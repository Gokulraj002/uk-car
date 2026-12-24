"use client";

import Link from "next/link";
import { useQuote } from "@/components/quote/QuoteProvider";
import { SizePicker } from "@/components/quote/SizePicker";
import { packagePages, serviceHref } from "@/content/pages";
import { useLive } from "@/lib/live";
import { money } from "@/lib/quote";
import styles from "./Home.module.css";

/** Pick a vehicle size and every package shows its price for it. */
export function SizeGuide() {
  const { size } = useQuote();
  const { services } = useLive();
  return (
    <div className={styles.sizes}>
      <SizePicker name="home-size" legend="Choose your vehicle size" />
      <ul aria-live="polite">
        {packagePages.map((p) => {
          const prices = services.find((s) => s.id === p.id)?.prices;
          return (
            <li key={p.id}>
              <Link href={serviceHref(p)}>{p.label}</Link>
              <strong data-text={!prices || size === "van"}>{prices && size !== "van" ? money(prices[size]) : "On request"}</strong>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
