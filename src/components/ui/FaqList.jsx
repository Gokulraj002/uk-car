import { JsonLd } from "./JsonLd";
import { LiveText } from "@/lib/live";
import { fillPrices } from "@/lib/quote";
import styles from "./ui.module.css";

/** `schema` marks the questions up for search engines. Use it on the page that owns them. */
export function FaqList({ items, schema }) {
  return (
    <div className={`card ${styles.faqs}`}>
      {items.map((f) => (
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
          mainEntity: (Array.isArray(schema) ? schema : items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: fillPrices(f.a) } })),
        }} />
      )}
    </div>
  );
}
