"use client";

import Link from "next/link";
import { QuoteLink } from "@/components/quote/QuoteLink";
import { Photo, Text } from "@/lib/text";
import styles from "./ui.module.css";

/** Without a title and text it uses the ones from the admin panel. */
export function CtaBand({ title, text, service }) {
  return (
    <section className={`dark ${styles.cta}`} aria-labelledby="cta-title">
      <div><Photo k="cta.photo" decorative fill sizes="(max-width: 680px) 100vw, 52vw" /></div>
      <div>
        <h2 id="cta-title">{title ?? <Text k="cta.title" />}</h2>
        <p>{text ?? <Text k="cta.text" />}</p>
        <div className="actions">
          {service ? <QuoteLink service={service}>Get a quote</QuoteLink> : <Link href="/quote" className="btn">Get a quote</Link>}
        </div>
      </div>
    </section>
  );
}
