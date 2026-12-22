import Link from "next/link";
import { priceLabel, serviceHref, type ServicePage } from "@/content/pages";
import styles from "./ServiceLinks.module.css";

/** Plain list of services with their price line. */
export function ServiceLinks({ pages }: { pages: ServicePage[] }) {
  return (
    <ul className={styles.links}>
      {pages.map((p) => (
        <li key={p.id}><Link href={serviceHref(p)}><span>{p.label}</span><span>{priceLabel(p.id)}</span></Link></li>
      ))}
    </ul>
  );
}
