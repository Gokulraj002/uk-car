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
        <div className={styles.actions}>
          <Link href="/quote" className="btn">Get a quote</Link>
          <Link href="/services" className="btn btn-quiet">See all services</Link>
        </div>
      </>
    ),
  },
  {
    end: 0.516,
    content: (
      <>
        <h2>Snow foam first. Then a two‑bucket hand wash.</h2>
        <p>Safe washing comes first, with clay bar treatment where the paint requires it.</p>
      </>
    ),
  },
  {
    end: 0.65,
    content: (
      <>
        <h2>Professional drying and finishing.</h2>
        <p>Glass, door shuts and tyre dressing, with attention to every detail.</p>
      </>
    ),
  },
  {
    end: 0.79,
    content: (
      <>
        <h2>Protected for up to seven years.</h2>
        <p>Our 7-year, 10H ceramic coating system, with ceramic protection for wheels and glass too.</p>
      </>
    ),
  },
  {
    end: 1,
    content: (
      <>
        <h2>All of it at your home or workplace.</h2>
        <p>Guide prices start from £44, and we agree the final price before any work begins.</p>
        <div className={styles.actions}>
          <Link href="/prices" className="btn">See prices</Link>
        </div>
      </>
    ),
  },
];

const FADE = 0.028;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function Hero() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const sectors = useRef<(HTMLSpanElement | null)[]>([]);

  const onProgress = useCallback((p: number) => {
    chapters.forEach(({ end }, i) => {
      const start = i ? chapters[i - 1].end : 0;
      const fadeIn = i === 0 ? 1 : clamp((p - start) / FADE);
      const fadeOut = i === chapters.length - 1 ? 1 : clamp((end - p) / FADE);
      const opacity = Math.min(fadeIn, fadeOut);
      const el = texts.current[i];
      if (el) {
        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${(1 - fadeIn) * 36 - (1 - fadeOut) * 24}px)`;
        el.dataset.active = String(opacity > 0.5);
      }
      sectors.current[i]?.style.setProperty("--fill", String(clamp((p - start) / (end - start))));
    });
  }, []);

  useScrollFrames({ track, canvas, name: "hero", count: 162, onProgress });

  return (
    <section id="top" data-hides-quote ref={track} className={styles.track} aria-label="Introduction">
      <div className={`on-dark ${styles.stage}`}>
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
        </div>
        {chapters.map((c, i) => (
          <div
            key={c.end}
            ref={(el) => { texts.current[i] = el; }}
            className={styles.chapter}
            data-active={i === 0}
          >
            {c.content}
          </div>
        ))}
        <div className={styles.sectors} aria-hidden="true">
          {chapters.map((c, i) => (
            <span
              key={c.end}
              ref={(el) => { sectors.current[i] = el; }}
              style={{ flexGrow: c.end - (i ? chapters[i - 1].end : 0) }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
