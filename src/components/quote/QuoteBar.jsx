"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLive } from "@/lib/live";
import { formatQuote, getQuote, serviceName, sizeLabel } from "@/lib/quote";
import { useQuote } from "./QuoteProvider";
import styles from "./QuoteBar.module.css";

/** Running total, shown once a package is picked and hidden on the quote page and near the footer. */
export function QuoteBar() {
  const { service, size, extras: picked } = useQuote();
  const live = useLive();
  const path = usePathname().replace(/(.)\/$/, "$1");
  const extras = picked.filter((id) => live.extras.some((e) => e.id === id && !e.hidden));
  const [covered, setCovered] = useState(false);

  // Steps aside where the page already shows the price, and for the footer.
  useEffect(() => {
    const seen = new Set();
    setCovered(false);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.isIntersecting ? "add" : "delete"](e.target);
      setCovered(seen.size > 0);
    });
    for (const el of document.querySelectorAll("[data-hides-quote], footer")) io.observe(el);
    return () => io.disconnect();
  }, [path]);

  const visible = (service !== "" || extras.length > 0) && !covered && path !== "/quote";
  const quote = getQuote(live, service, size, extras);

  return (
    <div className={`dark ${styles.bar}`} data-visible={visible} inert={!visible}>
      <div className={styles.text}>
        <span className={styles.name}>{serviceName(service, live) ?? "Extras only"}</span>
        <span className={styles.meta}>
          {sizeLabel(size)}
          {extras.length > 0 && `, ${extras.length} ${extras.length === 1 ? "extra" : "extras"}`}
          {quote.max > 0 && quote.unpriced.length > 0 && ", part to confirm"}
        </span>
      </div>
      <strong className={styles.price}>{formatQuote(quote)}</strong>
      <Link href="/quote" className="btn btn-sm">Finish quote</Link>
    </div>
  );
}
