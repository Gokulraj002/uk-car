"use client";

import Image from "next/image";
import { useQuote } from "@/components/quote/QuoteProvider";
import { extras, services } from "@/content/services";
import { isCovered, isUpgrade, range } from "@/lib/quote";
import styles from "./Extras.module.css";

const groups = [
  { id: "exterior", title: "Exterior protection" },
  { id: "interior", title: "Interior protection and treatments" },
] as const;

export function Extras() {
  const { service, extras: picked, toggleExtra } = useQuote();
  const chosen = services.find((s) => s.id === service);

  return (
    <section id="extras" className={`section ${styles.extras}`} aria-labelledby="extras-title">
      <div className={styles.shot}>
        <Image src="/images/snow-foam.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="section-head">
        <h2 id="extras-title" data-reveal>Extras and upgrades</h2>
        <p data-reveal>Add any of these to a package. Your quote keeps a running total as you go.</p>
      </div>
      <div className={styles.groups}>
        {groups.map((g) => (
          <div key={g.id} className={styles[g.id]}>
            <h3>{g.title}</h3>
            <ul>
              {extras.filter((e) => e.group === g.id).map((e) => {
                const covered = isCovered(chosen, e);
                const included = !!chosen?.covers?.includes(e.id);
                const price = included
                  ? "Included"
                  : covered
                    ? "Not needed"
                    : isUpgrade(chosen, e)
                      ? "Upgrade, we confirm"
                      : e.price
                        ? range(...e.price)
                        : "On request";
                return (
                  <li key={e.id}>
                    <label data-covered={covered}>
                      <input
                        type="checkbox"
                        checked={included || (!covered && picked.includes(e.id))}
                        disabled={covered}
                        onChange={() => toggleExtra(e.id)}
                      />
                      <span className={styles.box} aria-hidden="true" />
                      <span>{e.name}</span>
                      <span className={styles.price}>{price}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className={styles.note}>
          Guide prices, which may depend on vehicle size and condition. Only one paint coating can be chosen at a time.
        </p>
      </div>
    </section>
  );
}
