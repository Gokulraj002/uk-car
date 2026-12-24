import Image from "next/image";
import Link from "next/link";
import { pageById, serviceHref } from "@/content/pages";
import { LiveText } from "@/lib/live";
import styles from "./Home.module.css";

const panels = [
  { title: "Enhance", image: "/images/dark/detail-enhancement.webp", ids: ["enhancement", "tinting"] },
  { title: "Protect", image: "/images/dark/water-beading.webp", ids: ["signature", "ultimate", "ppf-front", "ppf-interior"] },
  { title: "Maintain", image: "/images/dark/foam-side.webp", ids: ["mini-valet", "deep-clean", "coating-maintenance"] },
  { title: "Restore", image: "/images/dark/headlight.webp", ids: ["headlights", "old-paint", "classic"] },
];

/** Four tall picture panels. The one you point at, or tab into, opens up. */
export function ServicePanels() {
  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.servicesHead}>
        <h2 id="services-title">Enhance, protect, maintain, <em>restore.</em></h2>
        <Link href="/prices" className="link"><LiveText text="Guide prices from {coating-maintenance}" /></Link>
      </div>
      <div className={styles.panels}>
        {panels.map((p) => (
          <article key={p.title} className={`dark ${styles.panel}`}>
            <Image src={p.image} alt="" fill sizes="(max-width: 1000px) 100vw, 45vw" />
            <div>
              <h3>{p.title}</h3>
              <ul>
                {p.ids.map((id) => {
                  const page = pageById(id);
                  return <li key={id}><Link href={serviceHref(page)}>{page.label}</Link></li>;
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
