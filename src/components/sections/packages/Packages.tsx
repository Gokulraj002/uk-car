"use client";

import { useState } from "react";
import { SizePicker } from "@/components/quote/SizePicker";
import { useQuote } from "@/components/quote/QuoteProvider";
import { services, sizes, type Service, type SizeId } from "@/content/services";
import { money } from "@/lib/quote";
import styles from "./Packages.module.css";

const priceFor = (s: Service, size: SizeId) => (s.prices && size !== "van" ? money(s.prices[size]) : "On request");

export function Packages() {
  const { size, service, setService } = useQuote();
  const [open, setOpen] = useState<string | null>(services[0].id);

  return (
    <section id="packages" className="section light" aria-labelledby="packages-title">
      <div className="section-head">
        <h2 id="packages-title" data-reveal>Packages and prices</h2>
        <p data-reveal>Pick your vehicle size and every price updates. Open a package to see exactly what is included.</p>
      </div>
      <div>
        <SizePicker name="package-size" legend="Your vehicle size" />
        <div className={styles.list}>
          {services.map((s) => {
            const isOpen = open === s.id;
            const picked = service === s.id;
            return (
              <article key={s.id} id={s.id} className={styles.item} data-open={isOpen}>
                <h3 className={styles.heading}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${s.id}-panel`}
                    onClick={() => setOpen(isOpen ? null : s.id)}
                  >
                    <span className={styles.name}>
                      {s.name}
                      <span className={styles.summary}>{s.summary}</span>
                    </span>
                    <span className={styles.price} data-request={priceFor(s, size) === "On request"}>{priceFor(s, size)}</span>
                    <span className={styles.icon} aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${s.id}-panel`} className={styles.panel}>
                  <div className={styles.inner}>
                    <div className={styles.about}>
                      <p>{s.description}</p>
                      <dl className={styles.prices}>
                        {sizes.map((z) => (
                          <div key={z.id} data-current={z.id === size}>
                            <dt>{z.label}</dt>
                            <dd>{priceFor(s, z.id)}</dd>
                          </div>
                        ))}
                      </dl>
                      <a href="#book" className="btn btn-dark" onClick={() => setService(s.id)}>
                        {picked ? "In your quote" : "Add to my quote"}
                        <span className="sr-only">: {s.name}</span>
                      </a>
                    </div>
                    <div>
                      <h4>Exterior</h4>
                      <ul>{s.exterior.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                    <div>
                      <h4>Interior</h4>
                      <ul>{s.interior.map((x) => <li key={x}>{x}</li>)}</ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className={styles.note}>
          All prices are guide prices in pounds sterling, based on vehicle size. Heavily contaminated or neglected
          vehicles may cost more, and travel charges may apply outside our standard service area.
        </p>
      </div>
    </section>
  );
}
