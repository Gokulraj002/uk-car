import { counties, towns } from "@/content/map";
import styles from "./Area.module.css";

/** Map of the service area. `highlight` picks out one county. */
export function AreaMap({ highlight }: { highlight?: string }) {
  return (
    <figure className={styles.map}>
      <svg viewBox="4 16 672 344" role="img" aria-label="Map of Hertfordshire and Essex, the Detail Circuit service area">
        {counties.map((c) => <path key={c.name} d={c.d} className={styles.county} data-on={!highlight || c.name === highlight} />)}
        {towns.map((t) => (
          <g key={t.name} className={t.major ? undefined : styles.minor}>
            <circle cx={t.x} cy={t.y} r="4" className={styles.pin} />
            <text
              x={t.label === "left" ? t.x - 9 : t.label === "below" ? t.x : t.x + 9}
              y={t.label === "below" ? t.y + 20 : t.y + 5}
              textAnchor={t.label === "left" ? "end" : t.label === "below" ? "middle" : "start"}
            >{t.name}</text>
          </g>
        ))}
      </svg>
      <figcaption>Contains OS data © Crown copyright and database right.</figcaption>
    </figure>
  );
}
