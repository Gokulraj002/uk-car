"use client";

import { useLive } from "@/lib/live";
import { BeforeAfter } from "./BeforeAfter";
import styles from "./Work.module.css";

/** Before-and-after gallery and reviews. Each part appears once it has real content. */
export function Work() {
  const { gallery, reviews } = useLive();
  return (
    <>
      {gallery.length > 0 && (
        <section id="work" className="section" aria-labelledby="work-title">
          <div className="section-head">
            <div>
              <h2 id="work-title">Before and after</h2>
              <p>Drag across each photo to compare.</p>
            </div>
          </div>
          <div className={styles.gallery}>
            {gallery.map((g) => <BeforeAfter key={g.before} {...g} />)}
          </div>
        </section>
      )}
      {reviews.length > 0 && (
        <section id="reviews" className="section" aria-labelledby="reviews-title">
          <div className="section-head"><h2 id="reviews-title">What customers say</h2></div>
          <ul className={styles.reviews}>
            {reviews.map((r) => (
              <li key={r.name + r.text} className="card">
                <figure>
                  <blockquote><p>{r.text}</p></blockquote>
                  <figcaption><strong>{r.name}</strong>{[r.vehicle, r.source].filter(Boolean).map((x) => `, ${x}`)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
