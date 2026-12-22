"use client";

import { useEffect, useState } from "react";
import { formatQuote, getQuote, serviceName, sizeLabel } from "@/lib/quote";
import { useQuote } from "./QuoteProvider";
import styles from "./QuoteBar.module.css";

/** Running total, shown once a package is picked and until the form or the closing section is on screen. */
export function QuoteBar() {
  const { service, size, extras } = useQuote();
  const [covered, setCovered] = useState(false);

  // Steps aside for the form, and for the closing call to action and footer.
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.isIntersecting ? "add" : "delete"](e.target);
      setCovered(seen.size > 0);
    });
    for (const el of document.querySelectorAll("#book, #closing, footer")) io.observe(el);
    return () => io.disconnect();
  }, []);

  const visible = (service !== "" || extras.length > 0) && !covered;
  const quote = getQuote(service, size, extras);

  return (
    <div className={styles.bar} data-visible={visible} inert={!visible}>
      <div className={styles.text}>
        <span className={styles.name}>{serviceName(service) ?? "Extras only"}</span>
        <span className={styles.meta}>
          {sizeLabel(size)}
          {extras.length > 0 && `, ${extras.length} ${extras.length === 1 ? "extra" : "extras"}`}
          {quote.max > 0 && quote.unpriced.length > 0 && ", part to confirm"}
        </span>
      </div>
      <strong className={styles.price}>{formatQuote(quote)}</strong>
      <a href="#book" className="btn btn-sm">Finish quote</a>
    </div>
  );
}
