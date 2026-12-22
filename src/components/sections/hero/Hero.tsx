"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const track = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const film = video.current!;
    const section = track.current!;
    const portrait = matchMedia("(orientation: portrait) and (max-width: 900px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = 0;
    let position = 0;
    let last = 0;

    function seek() {
      if (!film.seeking && Math.abs(film.currentTime - position) > 1 / 48) {
        film.currentTime = position;
      }
    }

    function animate(now: number) {
      const elapsed = last ? Math.min(now - last, 64) : 16;
      position += (target - position) * (1 - Math.exp(-elapsed / 70));
      if (Math.abs(target - position) < 0.02) position = target;
      seek();
      last = position === target ? 0 : now;
      frame = last ? requestAnimationFrame(animate) : 0;
    }

    function update() {
      if (!Number.isFinite(film.duration)) return;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - film.getBoundingClientRect().height;
      if (distance <= 0) return;
      const top = parseFloat(getComputedStyle(film).top);
      const progress = Math.min(1, Math.max(0, (top - rect.top) / distance));
      target = progress * (film.duration - 1 / 24);
      if (!frame && position !== target) frame = requestAnimationFrame(animate);
    }

    function reset() {
      cancelAnimationFrame(frame);
      frame = last = position = target = 0;
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      film.removeEventListener("loadedmetadata", update);
      film.removeEventListener("seeked", seek);
      film.pause();
    }

    function configure() {
      reset();
      const scrub = !reduced.matches;
      film.loop = !scrub;
      film.preload = scrub ? "auto" : "metadata";
      const scrollFilm = portrait.matches ? "/video/banner-portrait.mp4" : "/video/banner-scroll.mp4";
      film.src = scrub ? scrollFilm : "/video/banner.mp4";
      if (scrub) {
        film.addEventListener("loadedmetadata", update);
        film.addEventListener("seeked", seek);
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
      }
    }

    configure();
    portrait.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    return () => {
      reset();
      portrait.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
    };
  }, []);

  function togglePlay() {
    const film = video.current!;
    if (film.paused) film.play().catch(() => setPlaying(false));
    else film.pause();
  }

  return (
    <section ref={track} id="top" data-hides-quote className={styles.hero} aria-label="Mobile detailing">
      <h1 className="sr-only">Mobile car detailing in Hertfordshire and Essex</h1>
      <video ref={video} muted={muted} playsInline preload="metadata"
        poster="/video/poster.webp"
        aria-label="A black sports car is washed, dried and coated. Water beads on the finished paint. Instrumental music."
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <div className={styles.controls}>
        <button type="button" aria-label={playing ? "Pause film" : "Play film"} onClick={togglePlay}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M6 4h4v16H6zm8 0h4v16h-4z" : "M6 3l15 9-15 9z"} />
          </svg>
        </button>
        <button type="button" aria-label={muted ? "Unmute film" : "Mute film"} onClick={() => setMuted(!muted)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 9h4l5-5v16l-5-5H3Z" />
            <path d={muted ? "M16 9l6 6m0-6-6 6" : "M16 8q4 4 0 8m3-11q7 7 0 14"} />
          </svg>
        </button>
      </div>
    </section>
  );
}
