"use client";

import { QuoteLink } from "@/components/quote/QuoteLink";
import { useQuote } from "@/components/quote/QuoteProvider";
import { SizePicker } from "@/components/quote/SizePicker";
import { priceLabel } from "@/content/pages";
import { useLive } from "@/lib/live";
import { money, sizeLabel } from "@/lib/quote";
import styles from "./service.module.css";

/** Vehicle size, price and the way to book, at the top of each service page. */
export function PriceCard({ id }) {
  const { size } = useQuote();
  const { services, pages } = useLive();
  const service = services.find((s) => s.id === id);
  const prices = service?.prices;
  const hasList = service ? service.exterior.length + service.interior.length > 0 : pages.find((p) => p.id === id)?.covers;
  const price = prices && size !== "van" ? money(prices[size]) : null;

  return (
    <div className={`card ${styles.price}`} data-hides-quote>
      {prices && <SizePicker name="page-size" legend="Your vehicle size" />}
      <p className={styles.figure} aria-live="polite">
        <span>{price ? `Guide price, ${sizeLabel(size)?.toLowerCase()}` : "Guide price"}</span>
        <strong data-text={!price}>{price ?? (prices ? "Quoted for your van" : priceLabel(id, services))}</strong>
      </p>
      <div className="actions">
        <QuoteLink service={id}>{price ? "Get this quote" : "Ask for a price"}</QuoteLink>
        {hasList && <a href="#included" className="btn btn-quiet">{service ? "What is included" : "What it covers"}</a>}
      </div>
      <p className={styles.small}>We confirm the final price with you before any work begins.</p>
    </div>
  );
}
