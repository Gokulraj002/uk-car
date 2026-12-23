import Image from "next/image";
import Link from "next/link";
import { QuoteLink } from "@/components/quote/QuoteLink";
import styles from "./ui.module.css";

type Props = { title: string; text: string; service?: string };

export function CtaBand({ title, text, service }: Props) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className={`dark ${styles.cta}`}>
        <Image src="/images/navy/studio-front.webp" alt="" fill sizes="(max-width: 1312px) 100vw, 1312px" />
        <div>
          <h2 id="cta-title">{title}</h2>
          <p>{text}</p>
          <div className="actions">
            {service ? <QuoteLink service={service}>Get a quote</QuoteLink> : <Link href="/quote" className="btn">Get a quote</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
