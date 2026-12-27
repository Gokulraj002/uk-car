import Link from "next/link";
import { ServiceCard } from "@/components/service/ServiceCard";
import { Care } from "@/components/sections/care/Care";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHead } from "@/components/ui/PageHead";
import { compare } from "@/content/ceramic";
import { pageMetadata } from "@/lib/metadata";
import { LiveText } from "@/lib/live";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  path: "/ceramic-coating",
  title: "Mobile Ceramic Coating Hertfordshire & Essex",
  description:
    "Compare 3-year and 7-year 10H ceramic coatings for paint, wheels and glass, applied at your home or workplace in Herts and Essex. From {signature}.",
  image: "/images/photo/water-beading.webp",
});

export default function CeramicCoating() {
  return (
    <>
      <PageHead k="ceramic" trail={[{ href: "/ceramic-coating", label: "Ceramic coating" }]}>
        <div className="actions" style={{ marginTop: "1.75rem" }}>
          <Link href="/quote" className="btn">Get a quote</Link>
          <a href="#compare" className="btn btn-quiet">Compare coatings</a>
        </div>
      </PageHead>
      <div style={{ height: "clamp(2.5rem, 5vw, 4.5rem)" }} />
      <Care />

      <section id="compare" className="section" aria-labelledby="compare-title">
        <div className="section-head"><div><p className="eyebrow">Compare</p><h2 id="compare-title">Three years or seven?</h2><p>Both include a full interior and exterior detail.</p></div></div>
        <div className={`card ${styles.wrap}`}>
          <table className={styles.table}>
            <thead><tr><td /><th scope="col"><Link href="/services/signature-ceramic-detail">Signature</Link></th><th scope="col"><Link href="/services/ultimate-ceramic-detail">Ultimate</Link></th></tr></thead>
            <tbody>{compare.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td><LiveText text={a} /></td><td><LiveText text={b} /></td></tr>)}</tbody>
          </table>
        </div>
        <p className="note">
          Coating prices as extras: <LiveText text="1-year {extra:ceramic-1}, 3-year {extra:ceramic-3}, 7-year 10H {extra:ceramic-7}. Glass {extra:ceramic-glass} and wheels {extra:ceramic-wheel}." />
        </p>
      </section>

      <section className="section raised" aria-labelledby="options-title">
        <div className="section-head"><div><h2 id="options-title">Ceramic packages and maintenance</h2></div></div>
        <div className="grid-3">{["signature", "ultimate", "coating-maintenance"].map((id) => <ServiceCard key={id} id={id} />)}</div>
      </section>

      <section className="section" aria-labelledby="faqs-title">
        <div className="split">
          <div><p className="eyebrow">Questions</p><h2 id="faqs-title">Ceramic coating questions</h2></div>
          <FaqList k="faqs.ceramic" schema />
        </div>
      </section>
      <CtaBand title="Ready to protect your paint?" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
