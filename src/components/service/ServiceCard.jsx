"use client";

import Image from "next/image";
import Link from "next/link";
import { serviceHref } from "@/content/pages";
import { PriceLabel, useLive } from "@/lib/live";
import styles from "./service.module.css";

/** Shows nothing for a service hidden in the admin panel. */
export function ServiceCard({ id }) {
  const { pages, services, specialist } = useLive();
  const p = pages.find((x) => x.id === id);
  if (!p) return null;
  const summary = [...services, ...specialist].find((s) => s.id === id)?.summary;
  return (
    <article className={styles.card} data-reveal>
      <div className={styles.shot}>
        <Image src={p.image} alt="" fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 400px" />
        {p.tag && <span>{p.tag}</span>}
      </div>
      <div className={styles.cardBody}>
        <h3><Link href={serviceHref(p)}>{p.label}</Link></h3>
        <p>{summary || p.intro}</p>
        <div className={styles.cardFoot}>
          <strong><PriceLabel id={p.id} /></strong>
          <span aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  );
}
