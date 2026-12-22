import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { site } from "@/config/site";
import styles from "./ui.module.css";

export type Crumb = { href: string; label: string };

/** The trail shown on the page, and the same trail as structured data. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const all = [{ href: "/", label: "Home" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className={styles.crumbs}>
      <ol>
        {all.map((c, i) => (
          <li key={c.href}>
            {i === all.length - 1 ? <span aria-current="page">{c.label}</span> : <Link href={c.href}>{c.label}</Link>}
          </li>
        ))}
      </ol>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
      }} />
    </nav>
  );
}
