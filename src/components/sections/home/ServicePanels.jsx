"use client";

import Link from "next/link";
import { serviceHref } from "@/content/pages";
import { LiveText, useLive } from "@/lib/live";
import { Photo, Text } from "@/lib/text";
import styles from "./Home.module.css";

const panels = [
  { id: "enhance", ids: ["enhancement", "tinting"] },
  { id: "protect", ids: ["signature", "ultimate", "ppf-front", "ppf-interior"] },
  { id: "maintain", ids: ["mini-valet", "deep-clean", "coating-maintenance"] },
  { id: "restore", ids: ["headlights", "old-paint", "classic"] },
];

/** Four tall picture panels. The one you point at, or tab into, opens up. */
export function ServicePanels() {
  const { pages } = useLive();
  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.servicesHead}>
        <h2 id="services-title"><Text k="panels.title" /></h2>
        <Link href="/prices" className="link"><LiveText text="Guide prices from {coating-maintenance}" /></Link>
      </div>
      <div className={styles.panels}>
        {panels.map(({ id, ids }) => (
          <article key={id} className={`dark ${styles.panel}`}>
            <Photo k={`panel.${id}.photo`} decorative fill sizes="(max-width: 1000px) 100vw, 45vw" />
            <div>
              <h3><Text k={`panel.${id}`} /></h3>
              <ul>
                {pages.filter((p) => (p.panel ? p.panel === id : ids.includes(p.id))).map((p) => (
                  <li key={p.id}><Link href={serviceHref(p)}>{p.label}</Link></li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
