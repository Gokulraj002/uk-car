import Image from "next/image";
import Link from "next/link";
import { priceLabel, serviceHref, type ServicePage } from "@/content/pages";
import { services } from "@/content/services";
import styles from "./service.module.css";

export function ServiceCard({ page: p }: { page: ServicePage }) {
  return (
    <article className={`card ${styles.card}`} data-reveal>
      <div className={styles.shot}>
        <Image src={p.image} alt="" fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 400px" />
        <span>{p.tag}</span>
      </div>
      <div className={styles.cardBody}>
        <h3><Link href={serviceHref(p)}>{p.label}</Link></h3>
        <p>{services.find((s) => s.id === p.id)?.summary ?? p.intro}</p>
        <div className={styles.cardFoot}>
          <strong>{priceLabel(p.id)}</strong>
          <span aria-hidden="true">View details</span>
        </div>
      </div>
    </article>
  );
}
