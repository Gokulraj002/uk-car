"use client";

import { useCallback, useRef } from "react";
import { useScrollFrames } from "@/hooks/useScrollFrames";
import styles from "./Care.module.css";

/** Ends match the cuts in the film. */
const steps = [
  {
    end: 0.375,
    title: "Foam and decontaminate",
    text: "Pre-wash, snow foam and a safe hand wash, then tar, insect and contaminant removal, with clay bar treatment where required.",
  },
  {
    end: 0.735,
    title: "Polish, prepare, coat",
    text: "Single-stage machine polishing lifts gloss and reduces light swirl marks. Then comes ceramic coating preparation and application.",
  },
  {
    end: 1,
    title: "Choose your protection",
    text: "Choose 3-year protection with our Signature Detail, or the 7-year 10H system with our Ultimate Detail. Regular maintenance helps preserve coating performance.",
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
          <p className="eyebrow">Our ceramic packages</p>
          <h2 id="ceramic-title">What goes into a ceramic detail</h2>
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
