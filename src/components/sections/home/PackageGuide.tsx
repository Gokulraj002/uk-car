"use client";

import Link from "next/link";
import { useQuote } from "@/components/quote/QuoteProvider";
import { SizePicker } from "@/components/quote/SizePicker";
import { QuoteLink } from "@/components/quote/QuoteLink";
import { pageById, serviceHref } from "@/content/pages";
import { services } from "@/content/services";
import { money } from "@/lib/quote";
import styles from "./Home.module.css";

const order = ["mini-valet", "deep-clean", "enhancement", "signature", "ultimate", "coating-maintenance"];

export function PackageGuide() {
  const { size } = useQuote();
  return (
    <section className="section" id="packages" aria-labelledby="packages-title">
      <div className={styles.guide}>
        <div>
          <p className="eyebrow">Guide prices</p>
          <h2 id="packages-title">Care for <em>your car.</em></h2>
          <SizePicker name="home-size" legend="Choose your vehicle size" />
          <Link href="/prices" className="link">Compare packages and extras</Link>
        </div>
        <ul>
          {order.map(id => {
            const page = pageById(id);
            const { prices } = services.find(item => item.id === id)!;
            return (
              <li key={id}>
                <Link href={serviceHref(page)}>
                  <img src={page.image} width="106" height="78" alt="" loading="lazy" />
                  <div><h3>{page.label}</h3><span>{page.tag}</span></div>
                </Link>
                <QuoteLink service={id} className={styles.estimate}>
                  <span className="sr-only">Get a quote for {page.label}, </span>
                  {prices && size !== "van" ? money(prices[size]) : "Enquire"}
                  <span aria-hidden>↗</span>
                </QuoteLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
