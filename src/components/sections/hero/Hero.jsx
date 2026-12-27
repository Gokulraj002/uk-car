"use client";

import Link from "next/link";
import { useCallback, useRef } from "react";
import { Text } from "@/lib/text";
import { useScrollFrames } from "@/hooks/useScrollFrames";
import styles from "./Hero.module.css";

/** Chapter ends match the cuts in the film. */
const chapters = [
  {
    end: 0.206,
    content: (
      <>
        <h1>
          <Text k="hero.title" />{" "}
          <span><Text k="hero.text" /></span>
        </h1>
        <div className="actions">
          <Link href="/quote" className="btn">Request a booking</Link>
          <a href="#services" className="btn btn-quiet">Our services</a>
        </div>
      </>
    ),
  },
  { end: 0.423, content: <><h2><Text k="hero.2.title" /></h2><p><Text k="hero.2.text" /></p></> },
  { end: 0.579, content: <><h2><Text k="hero.3.title" /></h2><p><Text k="hero.3.text" /></p></> },
  { end: 0.773, content: <><h2><Text k="hero.4.title" /></h2><p><Text k="hero.4.text" /></p></> },
  {
    end: 1,
    content: (
      <>
        <h2><Text k="hero.5.title" /></h2>
        <p><Text k="hero.5.text" /></p>
        <div className="actions"><Link href="/quote" className="btn">Request a booking</Link></div>
      </>
    ),
  },
];

const FADE = 0.03;
const clamp = (n) => Math.min(1, Math.max(0, n));

export function Hero() {
  const track = useRef(null);
  const canvas = useRef(null);
  const texts = useRef([]);
  const marks = useRef([]);

  const onProgress = useCallback((p) => {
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

  useScrollFrames({ track, canvas, name: "orange", count: 104, onProgress });

  return (
    <>
      {/* The first part of the film starts downloading with the page, not after the scripts */}
      <link rel="preload" as="fetch" href="/frames/orange-sm/1.bin" media="(max-width: 760px)" crossOrigin="anonymous" fetchPriority="low" />
      <link rel="preload" as="fetch" href="/frames/orange/1.bin" media="(min-width: 760.1px)" crossOrigin="anonymous" fetchPriority="low" />
    <section id="top" data-hides-quote ref={track} className={`dark ${styles.track}`} aria-label="Introduction">
      <div className={styles.stage}>
        <div className={styles.screen}>
          <picture>
            <source media="(max-width: 760px)" srcSet="/frames/orange-sm/001.webp" />
            <img
              src="/frames/orange/001.webp"
              alt="Gloved hand polishing the rear wing of an orange sports car under studio lights"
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
    </>
  );
}
