"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useQuote } from "@/components/quote/QuoteProvider";
import { specialist } from "@/content/services";
import styles from "./Specialist.module.css";

/** The picture follows whichever service is in the middle of the screen. */
export function SpecialistList() {
  const { setService } = useQuote();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const rows = [...(list.current?.children ?? [])];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(rows.indexOf(e.target));
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const row of rows) io.observe(row);
    return () => io.disconnect();
  }, []);

  return (
    <div className={styles.layout}>
      <div className={styles.media} aria-hidden="true">
        {specialist.map((s, i) => (
          <Image key={s.id} src={s.image} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" data-active={i === active} />
        ))}
      </div>
      <ul ref={list} className={styles.list}>
        {specialist.map((s, i) => (
          <li key={s.id} data-active={i === active}>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
            <div className={styles.foot}>
              <span>{s.price}</span>
              <a href="#book" className="link" onClick={() => setService(s.id)}>
                Ask for a quote<span className="sr-only"> for {s.name}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
