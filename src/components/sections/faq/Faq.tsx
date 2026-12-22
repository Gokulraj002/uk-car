import { faqs } from "@/content/faqs";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section id="faqs" className="section" aria-labelledby="faqs-title">
      <div className={styles.layout}>
        <h2 id="faqs-title" data-reveal>Good to know</h2>
        <div>
          {faqs.map((f) => (
            <details key={f.q} className={styles.item}>
              <summary><h3>{f.q.replace(/(\d)-year/g, "$1\u2011year")}</h3><span aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
