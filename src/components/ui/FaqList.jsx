"use client";

import { ceramicFaqs, faqs } from "@/content/faqs";
import { LiveText, useLive } from "@/lib/live";
import { fillPrices } from "@/lib/quote";
import { JsonLd } from "./JsonLd";
import styles from "./ui.module.css";

const lists = { faqs, "faqs.ceramic": ceramicFaqs };

/** A saved list of questions: "faqs" or "faqs.ceramic". */
export const useFaqs = (k) => useLive().text[k] ?? lists[k];

/** Pass `items`, or the name of a saved list as `k`. `schema` marks the whole list up for search engines. */
export function FaqList({ items, k, group, schema }) {
  const live = useLive();
  const all = items ?? live.text[k] ?? lists[k];
  const shown = group ? all.filter((f) => f.group === group) : all;
  return (
    <div className={`card ${styles.faqs}`}>
      {shown.map((f) => (
        <details key={f.q}>
          <summary><h3>{f.q.replace(/(\d)-year/g, "$1\u2011year")}</h3><span aria-hidden="true" /></summary>
          <p><LiveText text={f.a} /></p>
        </details>
      ))}
      {schema && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: "en-GB",
          mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: fillPrices(f.a, live) } })),
        }} />
      )}
    </div>
  );
}
