"use client";

import Link from "next/link";
import { useQuote } from "@/components/quote/QuoteProvider";
import { SizePicker } from "@/components/quote/SizePicker";
import { serviceHref } from "@/content/pages";
import { useLive, usePages } from "@/lib/live";
import { money } from "@/lib/quote";
import styles from "./PriceList.module.css";

export function PriceList() {
  const { service, size, setService } = useQuote();
  const { services } = useLive();
  const pages = usePages("package");
  return (
    <div>
      <SizePicker name="price-size" legend="Your vehicle size" />
      <ul className={`card ${styles.list}`}>
        {pages.map((p) => {
          const s = services.find((x) => x.id === p.id);
          const chosen = service === p.id;
          return (
            <li key={p.id} data-chosen={chosen}>
              <div>
                <h3><Link href={serviceHref(p)}>{p.label}</Link></h3>
                <p>{s.summary}</p>
              </div>
              <strong data-text={!s.prices || size === "van"}>{s.prices && size !== "van" ? money(s.prices[size]) : "On request"}</strong>
              <button type="button" className={chosen ? "btn btn-sm" : "btn btn-sm btn-quiet"} aria-pressed={chosen} onClick={() => setService(chosen ? "" : p.id)}>
                {chosen ? "Added" : "Add to quote"}<span className="sr-only">: {p.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
