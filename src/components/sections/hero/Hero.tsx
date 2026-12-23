"use client";

import Link from "next/link";
import { useCallback, useRef, type ReactNode } from "react";
import { useScrollFrames } from "@/hooks/useScrollFrames";
import styles from "./Hero.module.css";

/** Chapter ends match the cuts in the film. */
const chapters: { end: number; content: ReactNode }[] = [
  {
    end: 0.26,
    content: (
      <>
        <h1>
          Precision in every detail.{" "}
          <span>Mobile car detailing and ceramic coating across Hertfordshire and Essex.</span>
        </h1>
        <div className="actions">
          <Link href="/quote" className="btn">Request a booking</Link>
          <a href="#services" className="btn btn-quiet">Our services</a>
        </div>
      </>
    ),
  },
  { end: 0.516, content: <><h2>Maintain</h2><p>Snow foam, a safe hand wash and careful interior cleaning.</p></> },
  { end: 0.65, content: <><h2>Enhance</h2><p>Detailing and machine polishing to restore gloss and clarity.</p></> },
  { end: 0.79, content: <><h2>Protect</h2><p>Ceramic coating for up to seven years, with a 10H system.</p></> },
  {
    end: 1,
    content: (
      <>
        <h2>We come to you</h2>
        <p>At your home or workplace, where suitable working conditions are available.</p>
        <div className="actions"><Link href="/quote" className="btn">Request a booking</Link></div>
      </>
    ),
  },
];

const FADE = 0.03;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function Hero() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);

  const onProgress = useCallback((p: number) => {
    chapters.forEach(({ end }, i) => {
      const start = i ? chapters[i - 1].end : 0;
      const enter = i === 0 ? 1 : clamp((p - start) / FADE);
      const leave = i === chapters.length - 1 ? 1 : clamp((end - p) / FADE);
      const el = texts.current[i];
      if (el) {
        // Each line slides in along the logo's slant and out the other side.
        el.style.opacity = String(Math.min(enter, leave));
        el.style.transform = `translateX(${(1 - enter) * 70 - (1 - leave) * 70}px)`;
        el.dataset.active = String(Math.min(enter, leave) > 0.5);
      }
      marks.current[i]?.style.setProperty("--fill", String(clamp((p - start) / (end - start))));
    });
  }, []);

  useScrollFrames({ track, canvas, name: "hero", count: 162, onProgress });

  return (
    <section id="top" data-hides-quote ref={track} className={`dark ${styles.track}`} aria-label="Introduction">
      <div className={styles.stage}>
        <div className={styles.screen}>
          <picture>
            <source media="(max-width: 760px)" srcSet="/frames/hero-sm/001.webp" />
            <img
              src="/frames/hero/001.webp"
              alt="Black supercar with water beading across its freshly detailed paint"
              width={1280}
              height={720}
              fetchPriority="high"
              className={styles.film}
            />
          </picture>
          <canvas ref={canvas} className={`${styles.film} ${styles.canvas}`} aria-hidden="true" />
          <div className={styles.scrim} />
          {/* Slanted shutters that open once, when the page loads */}
          <div className={styles.shutters} aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </div>
        {chapters.map((c, i) => (
          <div key={c.end} ref={(el) => { texts.current[i] = el; }} className={styles.chapter} data-active={i === 0}>
            {c.content}
          </div>
        ))}
        <div className={styles.marks} aria-hidden="true">
          {chapters.map((c, i) => <span key={c.end} ref={(el) => { marks.current[i] = el; }} />)}
        </div>
      </div>
    </section>
  );
}
