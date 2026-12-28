import { useEffect, useRef } from "react";

const PARALLEL_DECODES = 4;
/** Milliseconds without scrolling before the film settles on one frame. */
const REST = 140;
/** Decoded frames kept ready each side of the current one. */
const WINDOW = 14;

/** The film is split over this many files, coarse to fine. See scripts/pack-frames.mjs. */
const PACKS = 4;
/** One grey pixel, to find out whether this browser can show AVIF. */
const AVIF_TEST = "AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAANZtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAACJpbG9jAAAAAERAAAEAAQAAAAAA+gABAAAAAAAAABoAAAAjaWluZgAAAAAAAQAAABVpbmZlAgAAAAABAABhdjAxAAAAAA5waXRtAAAAAAABAAAAVmlwcnAAAAA4aXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAABZpcG1hAAAAAAAAAAEAAQOBAgMAAAAibWRhdBIACgc4AAaQENBpMg0cQmLk4AAWAACQNY41";

async function pickFormat() {
  try {
    const bytes = Uint8Array.from(atob(AVIF_TEST), (c) => c.charCodeAt(0));
    (await createImageBitmap(new Blob([bytes], { type: "image/avif" }))).close();
    return "avif";
  } catch {
    return "webp";
  }
}

/** Reads one pack, handing over each frame as soon as it has downloaded. */
async function readPack(url, type, signal, onFrame) {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) return;
  const reader = res.body.getReader();
  let held = new Uint8Array(0);
  let frames;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    const joined = new Uint8Array(held.length + value.length);
    joined.set(held);
    joined.set(value, held.length);
    held = joined;

    if (!frames) {
      const view = new DataView(held.buffer);
      if (held.length < 4 || held.length < 4 + view.getUint32(0, true) * 8) continue;
      frames = Array.from({ length: view.getUint32(0, true) }, (_, k) => ({
        index: view.getUint32(4 + k * 8, true),
        size: view.getUint32(8 + k * 8, true),
      }));
      held = held.slice(4 + frames.length * 8);
    }
    while (frames.length && held.length >= frames[0].size) {
      const { index, size } = frames.shift();
      onFrame(index, new Blob([held.slice(0, size)], { type }));
      held = held.slice(size);
    }
  }
}

/**
 * Plays an image sequence on a canvas as the page scrolls.
 *
 * Compressed frames are fetched once, then decoded off the main thread shortly
 * before they are needed. Only a small window stays decoded, which keeps
 * scrolling smooth and memory low on phones. Between two frames it blends them,
 * so the film moves smoothly with fewer pictures to download.
 */
export function useScrollFrames({ track, canvas, name, count, onProgress }) {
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
    const blobs = new Array(count);
    const ready = new Map();
    const decoding = new Set();
    const abort = new AbortController();
    const last = count - 1;
    let current = -1;
    let goal = 0;
    let drawn = -1;
    let raf = 0;
    let time = 0;
    let scrolled = 0;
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
        if (Math.abs(i - here) > WINDOW * 2 && Math.abs(i - heading) > WINDOW * 2 ) {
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

    /**
     * Blends the nearest frames we have on each side of where the film should be. While the film is
     * still downloading those can be far apart, and a blend glides where a cut would jump.
     */
    const draw = () => {
      const want = Math.max(0, current) * last;
      let before = -1;
      let after = Infinity;
      for (const i of ready.keys()) {
        if (i <= want) before = Math.max(before, i);
        else after = Math.min(after, i);
      }
      if (before < 0) before = after;
      if (before === Infinity) return;
      let mix = after === Infinity || after === before ? 0 : (want - before) / (after - before);
      // Over a wide gap, more of the time is spent on a clean picture.
      if (after - before > 1) mix = Math.min(1, Math.max(0, (mix - 0.5) * 1.8 + 0.5));
      const shown = mix < 0.02 ? before : mix > 0.98 ? after : before + (after - before) * mix;
      if (shown === drawn) return;

      const first = ready.get(shown === after ? after : before);
      // Native size: CSS object-fit scales it to the screen on the GPU.
      if (canvasEl.width !== first.width) {
        canvasEl.width = first.width;
        canvasEl.height = first.height;
      }
      ctx.globalAlpha = 1;
      ctx.drawImage(first, 0, 0);
      if (shown !== before && shown !== after) {
        ctx.globalAlpha = mix;
        ctx.drawImage(ready.get(after), 0, 0);
      }
      canvasEl.dataset.ready = "true";
      drawn = shown;
    };

    const tick = (now) => {
      raf = 0;
      const dt = time ? Math.min(64, now - time) : 16;
      // Follows the scroll exactly, then comes to rest on a whole frame, so a still film is sharp.
      const exact = readScroll();
      const resting = now - scrolled > REST;
      goal = resting ? Math.round(exact * last) / last : exact;
      const next = current < 0 ? goal : current + (goal - current) * (1 - Math.exp(-dt / 110));
      const settled = Math.abs(goal - next) < 0.0004;
      const moved = current !== (settled ? goal : next);
      current = settled ? goal : next;
      if (started) {
        draw();
        decodeAround();
      }
      if (moved) report.current?.(current);
      const done = settled && resting;
      time = done ? 0 : now;
      if (!done) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && !abort.signal.aborted) raf = requestAnimationFrame(tick);
    };

    const load = () => {
      if (started) return;
      started = true;
      const keep = (i, blob) => {
        blobs[i] = blob;
        wake();
      };
      // On a slow or data-saving connection the first two packs are enough.
      const net = navigator.connection;
      const packs = net?.saveData || /2g/.test(net?.effectiveType ?? "") ? 2 : PACKS;
      void (async () => {
        const format = await pickFormat();
        for (let n = 1; n <= packs && !abort.signal.aborted; n++) {
          // A pack that fails is skipped; the frames around its gaps are shown instead.
          await readPack(`/frames/${folder}/${format}-${n}.bin`, `image/${format}`, abort.signal, keep).catch(() => {});
        }
      })();
    };

    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: "120% 0px" });
    near.observe(trackEl);
    const onScroll = () => {
      scrolled = performance.now();
      wake();
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", wake, { passive: true });
    wake();

    return () => {
      abort.abort();
      cancelAnimationFrame(raf);
      near.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", wake);
      for (const bitmap of ready.values()) bitmap.close();
    };
  }, [track, canvas, name, count]);
}
