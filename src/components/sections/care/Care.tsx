"use client";

import { useCallback, useRef } from "react";
import { useScrollFrames } from "@/hooks/useScrollFrames";
import styles from "./Care.module.css";

/** Ends match the cuts in the film. */
const steps = [
  {
    end: 0.375,
    title: "Foam and decontaminate",
    text: "Snow foam, a safe hand wash and removal of tar, insects and bonded contamination, with clay bar where the paint needs it.",
  },
  {
    end: 0.735,
    title: "Polish, prepare, coat",
    text: "Single-stage machine polishing lifts gloss and reduces light swirl marks. Then the surface is prepared and the coating applied by hand.",
  },
  {
    end: 1,
    title: "Let the weather prove it",
    text: "Choose 3-year protection with our Signature Detail, or the 7-year 10H system with our Ultimate Detail. Regular coating-safe washes keep it performing.",
  },
];

export function Care() {
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  const onProgress = useCallback((p: number) => {
    const active = steps.findIndex((s) => p < s.end);
    steps.forEach((s, i) => {
      const start = i ? steps[i - 1].end : 0;
      const el = items.current[i];
      if (!el) return;
      el.dataset.active = String(i === (active < 0 ? steps.length - 1 : active));
      el.style.setProperty("--fill", String(Math.min(1, Math.max(0, (p - start) / (s.end - start)))));
    });
  }, []);

  useScrollFrames({ track, canvas, name: "care", count: 112, onProgress });

  return (
    <section id="ceramic" data-hides-quote ref={track} className={styles.track} aria-labelledby="ceramic-title">
      <div className={styles.stage}>
        <div className={styles.text}>
          <p className="eyebrow">Step by step</p>
          <h2 id="ceramic-title">How a ceramic coating goes on</h2>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.title} ref={(el) => { items.current[i] = el; }} data-active={i === 0}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/coating-application.webp" alt="Gloved hand applying ceramic coating to a black bonnet" width={1280} height={716} loading="lazy" className={styles.film} />
          <canvas ref={canvas} className={`${styles.film} ${styles.canvas}`} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
