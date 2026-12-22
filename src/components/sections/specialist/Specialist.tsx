import Image from "next/image";
import { specialist } from "@/content/services";
import { SpecialistLink } from "./SpecialistLink";
import styles from "./Specialist.module.css";

export function Specialist() {
  return (
    <section id="specialist" className={`section ${styles.specialist}`} aria-labelledby="specialist-title">
      <div className={styles.layout}>
        <div className={styles.aside}>
          <h2 id="specialist-title" data-reveal>Specialist work, quoted for your car</h2>
          <p data-reveal>
            Film, tint and restoration depend on the vehicle, the materials and the condition we find. Tell us what you
            have in mind and we will assess it individually.
          </p>
          <div className={styles.image} data-reveal>
            <Image src="/images/headlight.webp" alt="Close view of a clear LED headlight on a black supercar" fill sizes="(max-width: 900px) 90vw, 42vw" />
          </div>
        </div>
        <ul className={styles.list}>
          {specialist.map((s) => (
            <li key={s.id} data-reveal>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <div className={styles.foot}>
                <span>{s.price}</span>
                <SpecialistLink id={s.id} name={s.name} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
