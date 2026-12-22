import { counties, towns } from "@/content/map";
import styles from "./Area.module.css";

export function Area() {
  return (
    <section id="area" className={`section ${styles.area}`} aria-labelledby="area-title">
      <div className={styles.layout}>
        <div>
          <h2 id="area-title" data-reveal>Mobile detailing in Hertfordshire and Essex</h2>
          <p data-reveal>
            From Watford and St Albans to Chelmsford, Colchester and Southend, we bring the detail to your driveway or
            workplace. All we need is a suitable space to work in.
          </p>
          <p data-reveal>
            Just outside the two counties? Ask anyway. We cover surrounding areas subject to availability, and travel
            charges may apply.
          </p>
          <a href="#book" className="btn" data-reveal>Check your postcode</a>
        </div>
        <figure>
          <svg viewBox="4 16 672 344" role="img" aria-label="Map of Hertfordshire and Essex, the Detail Circuit service area">
            {counties.map((c) => <path key={c.name} d={c.d} className={styles.county} />)}
            {towns.map((t) => (
              <g key={t.name} className={t.major ? undefined : styles.minor}>
                <path d={`M${t.x - 2} ${t.y - 4}h7l-3.6 8h-7z`} className={styles.pin} />
                <text
                  x={t.label === "left" ? t.x - 7 : t.label === "below" ? t.x : t.x + 10}
                  y={t.label === "below" ? t.y + 20 : t.y + 5}
                  textAnchor={t.label === "left" ? "end" : t.label === "below" ? "middle" : "start"}
                >{t.name}</text>
              </g>
            ))}
          </svg>
          <figcaption>Contains OS data © Crown copyright and database right.</figcaption>
        </figure>
      </div>
    </section>
  );
}
