"use client";

import Link from "next/link";
import { serviceHref } from "@/content/pages";
import { PriceLabel, usePages } from "@/lib/live";
import styles from "./ServiceLinks.module.css";

/** Plain list of the services of one kind, with their price line. */
export function ServiceLinks({ group }) {
  const pages = usePages(group);
  return (
    <ul className={styles.links}>
      {pages.map((p) => (
        <li key={p.id}><Link href={serviceHref(p)}><span>{p.label}</span><span><PriceLabel id={p.id} /></span></Link></li>
      ))}
    </ul>
  );
}
