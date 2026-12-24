"use client";

import { useQuote } from "@/components/quote/QuoteProvider";
import { sizes } from "@/content/services";
import { useLive } from "@/lib/live";
import { money } from "@/lib/quote";
import styles from "./service.module.css";

export function PriceRows({ id }) {
  const { size } = useQuote();
  const service = useLive().services.find((s) => s.id === id);
  if (!service?.prices) return null;
  return (
    <section className="section raised" aria-labelledby="prices-title">
      <div className="split">
        <div>
          <p className="eyebrow">Prices</p>
          <h2 id="prices-title">Guide prices by vehicle size</h2>
          <p className="note">Heavily contaminated or neglected vehicles may cost more, and travel charges may apply outside our standard service area.</p>
        </div>
        <div className={`card ${styles.table}`}>
          <table className={styles.rows}>
            <caption className="sr-only">Guide prices for {service.name} by vehicle size</caption>
            <thead><tr><th scope="col">Vehicle size</th><th scope="col">Guide price</th></tr></thead>
            <tbody>
              {sizes.map((z) => (
                <tr key={z.id} data-current={z.id === size}>
                  <th scope="row">{z.label}<small>{z.examples}</small></th>
                  <td>{z.id !== "van" ? money(service.prices[z.id]) : "On request"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
