import { counties } from "@/content/map";
import styles from "./Area.module.css";

/** Map of the two counties in the service area. */
export function AreaMap() {
  return (
    <figure className={styles.map}>
      <svg viewBox="4 16 672 344" role="img" aria-label="Map of Hertfordshire and Essex, the Detail Circuit service area">
        {counties.map((c) => <path key={c.name} d={c.d} className={styles.county} />)}
        <text x="165" y="185" textAnchor="middle">Hertfordshire</text>
        <text x="430" y="190" textAnchor="middle">Essex</text>
      </svg>
      <figcaption>Contains OS data © Crown copyright and database right.</figcaption>
    </figure>
  );
}
