import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/quote/QuoteLink";
import styles from "./ui.module.css";

export function CtaBand({ title, text, service }) {
  return (
    <section className={styles.cta} aria-labelledby="cta-title">
      <div><Image src="/images/photo/studio-front.webp" alt="" fill sizes="(max-width: 680px) 100vw, 52vw" /></div>
      <div>
        <h2 id="cta-title">{title}</h2>
        <p>{text}</p>
        <div className="actions">
          {service ? <QuoteLink service={service}>Get a quote</QuoteLink> : <Link href="/quote" className="btn">Get a quote</Link>}
        </div>
      </div>
    </section>
  );
}
