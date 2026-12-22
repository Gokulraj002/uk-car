import { useEffect, useRef, type RefObject } from "react";

type Options = {
  /** Tall element whose scroll distance drives the film. */
  track: RefObject<HTMLElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
  /** Folder under /frames. A `-sm` sibling holds the phone version. */
  name: string;
  count: number;
  /** Called with eased progress, 0 to 1, whenever it changes. */
  onProgress?: (progress: number) => void;
};

const PARALLEL_LOADS = 8;
const PARALLEL_DECODES = 4;
/** Decoded frames kept ready each side of the current one. */
const WINDOW = 14;

/** Coarse-to-fine order, so scrubbing works long before every frame arrives. */
function loadOrder(count: number) {
  const seen = new Set<number>([0, count - 1]);
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) seen.add(i);
  return [...seen];
}

/**
 * Plays an image sequence on a canvas as the page scrolls.
 *
 * Compressed frames are fetched once, then decoded off the main thread shortly
 * before they are needed. Only a small window stays decoded, which keeps
 * scrolling smooth and memory low on phones.
 */
export function useScrollFrames({ track, canvas, name, count, onProgress }: Options) {
  const report = useRef(onProgress);
  useEffect(() => {
    report.current = onProgress;
  });

  useEffect(() => {
    const trackEl = track.current;
    const canvasEl = canvas.current;
    const ctx = canvasEl?.getContext("2d", { alpha: false });
    if (!trackEl || !canvasEl || !ctx) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const folder = matchMedia("(max-width: 760px)").matches ? `${name}-sm` : name;
    const blobs: (Blob | undefined)[] = new Array(count);
    const ready = new Map<number, ImageBitmap>();
    const decoding = new Set<number>();
    const abort = new AbortController();
    const last = count - 1;
    let current = -1;
    let goal = 0;
    let drawn = -1;
    let raf = 0;
    let time = 0;
    let started = false;

    const readScroll = () => {
      const rect = trackEl.getBoundingClientRect();
      const distance = rect.height - innerHeight;
      return distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
    };

    const decodeAround = () => {
      const here = Math.round(Math.max(0, current) * last);
      const heading = Math.round(goal * last);
      for (const [i, bitmap] of ready) {
        if (Math.abs(i - here) > WINDOW * 2 && Math.abs(i - heading) > WINDOW * 2 && i !== drawn) {
          bitmap.close();
          ready.delete(i);
        }
      }
      const ahead = heading >= here ? 1 : -1;
      const wanted = [here, heading];
      for (let d = 1; d <= WINDOW; d++) wanted.push(here + d * ahead, here - d * ahead);
      for (const i of wanted) {
        if (decoding.size >= PARALLEL_DECODES) return;
        const blob = blobs[i];
        if (!blob || ready.has(i) || decoding.has(i)) continue;
        decoding.add(i);
        createImageBitmap(blob)
          .then((bitmap) => {
            if (abort.signal.aborted) bitmap.close();
            else ready.set(i, bitmap);
          })
          .catch(() => {
            blobs[i] = undefined;
          })
          .finally(() => {
            decoding.delete(i);
            wake();
          });
      }
    };

    const draw = () => {
      const want = Math.max(0, current) * last;
      let best = -1;
      for (const i of ready.keys()) if (best < 0 || Math.abs(i - want) < Math.abs(best - want)) best = i;
      if (best < 0 || best === drawn) return;
      const bitmap = ready.get(best)!;
      // Native size: CSS object-fit scales it to the screen on the GPU.
      if (canvasEl.width !== bitmap.width) {
        canvasEl.width = bitmap.width;
        canvasEl.height = bitmap.height;
      }
      ctx.drawImage(bitmap, 0, 0);
      canvasEl.dataset.ready = "true";
      drawn = best;
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = time ? Math.min(64, now - time) : 16;
      goal = readScroll();
      const next = current < 0 ? goal : current + (goal - current) * (1 - Math.exp(-dt / 110));
      const settled = Math.abs(goal - next) < 0.0004;
      const moved = current !== (settled ? goal : next);
      current = settled ? goal : next;
      if (started) {
        draw();
        decodeAround();
      }
      if (moved) report.current?.(current);
      time = settled ? 0 : now;
      if (!settled) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && !abort.signal.aborted) raf = requestAnimationFrame(tick);
    };

    const load = () => {
      if (started) return;
      started = true;
      const queue = loadOrder(count);
      const worker = async () => {
        for (let i = queue.shift(); i !== undefined && !abort.signal.aborted; i = queue.shift()) {
          try {
            const res = await fetch(`/frames/${folder}/${String(i + 1).padStart(3, "0")}.webp`, { signal: abort.signal });
            if (!res.ok) continue;
            blobs[i] = await res.blob();
            wake();
          } catch {
            // A missing frame is skipped; its neighbour is shown instead.
          }
        }
      };
      for (let n = 0; n < PARALLEL_LOADS; n++) void worker();
    };

    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: "120% 0px" });
    near.observe(trackEl);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake, { passive: true });
    wake();

    return () => {
      abort.abort();
      cancelAnimationFrame(raf);
      near.disconnect();
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      for (const bitmap of ready.values()) bitmap.close();
    };
  }, [track, canvas, name, count]);
}
