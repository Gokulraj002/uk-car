import Link from "next/link";
import { serviceHref } from "@/content/pages";
import { PriceLabel } from "@/lib/live";
import styles from "./ServiceLinks.module.css";

/** Plain list of services with their price line. */
export function ServiceLinks({ pages }) {
  return (
    <ul className={styles.links}>
      {pages.map((p) => (
        <li key={p.id}><Link href={serviceHref(p)}><span>{p.label}</span><span><PriceLabel id={p.id} /></span></Link></li>
      ))}
    </ul>
  );
}
