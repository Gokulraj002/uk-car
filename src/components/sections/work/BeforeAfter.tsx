"use client";

import Image from "next/image";
import { useState } from "react";
import type { BeforeAfter as Item } from "@/content/work";
import styles from "./Work.module.css";

export function BeforeAfter({ title, before, after, alt }: Item) {
  const [split, setSplit] = useState(50);
  return (
    <figure>
      <div className={styles.compare} style={{ "--split": `${split}%` } as React.CSSProperties}>
        <Image src={after} alt={`${alt}, after`} fill sizes="(max-width: 900px) 90vw, 45vw" />
        <div className={styles.before}>
          <Image src={before} alt={`${alt}, before`} fill sizes="(max-width: 900px) 90vw, 45vw" />
        </div>
        <span className={styles.handle} aria-hidden="true" />
        <input type="range" min={0} max={100} value={split} aria-label={`Compare before and after: ${title}`} onChange={(e) => setSplit(+e.target.value)} />
      </div>
      <figcaption className={styles.caption}>{title}</figcaption>
    </figure>
  );
}
