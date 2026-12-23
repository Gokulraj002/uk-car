"use client";

import { useQuote } from "@/components/quote/QuoteProvider";
import { extras, services } from "@/content/services";
import { isCovered, isUpgrade, range } from "@/lib/quote";
import styles from "./Extras.module.css";

const groups = [
  { id: "exterior", title: "Exterior protection" },
  { id: "interior", title: "Interior protection and treatments" },
] as const;

type Props = {
  title: string;
  text: string;
  /** Show only these extras, in one list */
  only?: string[];
  /** The service this page is about: added to the quote along with the first extra */
  forService?: string;
};

export function Extras({ title, text, only, forService }: Props) {
  const { service, setService, extras: picked, toggleExtra } = useQuote();
  const chosen = services.find((s) => s.id === (forService ?? service));
  const lists = only
    ? [{ id: "picked", title: null, items: extras.filter((e) => only.includes(e.id)) }]
    : groups.map((g) => ({ ...g, items: extras.filter((e) => e.group === g.id) }));

  return (
    <section id="extras" className="section raised" aria-labelledby="extras-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Extras</p>
          <h2 id="extras-title">{title}</h2>
          <p>{text}</p>
        </div>
      </div>
      <div className={styles.groups} data-single={!!only}>
        {lists.map((g) => (
          <div key={g.id} className={`card ${styles.group}`}>
            {g.title && <h3>{g.title}</h3>}
            <ul>
              {g.items.map((e) => {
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
                        onChange={() => {
                          if (forService && service !== forService) setService(forService);
                          toggleExtra(e.id);
                        }}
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
        <p className="note">
          Guide prices, which may depend on vehicle size and condition. Only one paint coating can be chosen at a time.
        </p>
      </div>
    </section>
  );
}
