import Link from "next/link";
import { ServiceCard } from "@/components/service/ServiceCard";
import { Care } from "@/components/sections/care/Care";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHead } from "@/components/ui/PageHead";
import { pageById, type Faq } from "@/content/pages";
import { extras } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { range } from "@/lib/quote";
import styles from "./page.module.css";

export const metadata = pageMetadata({
  path: "/ceramic-coating",
  title: "Mobile Ceramic Coating Hertfordshire & Essex",
  description:
    "Compare 3-year and 7-year 10H ceramic coatings for paint, wheels and glass, applied at your home or workplace in Herts and Essex. From £400.",
  image: "/images/mono/water-beading.webp",
});

const compare = [
  ["Paint coating", "3-year ceramic", "7-year, 10H ceramic"],
  ["Machine polish first", "Single stage", "Single stage"],
  ["Wheels coated", "Optional extra", "Included"],
  ["Exterior glass coated", "Optional extra", "Included"],
  ["Engine bay cleaned", "Optional extra", "Included"],
  ["Leather, fabric and Alcantara protection", "Optional extra", "Included"],
  ["Guide price", "From £400", "From £592"],
];

const faqs: Faq[] = [
  { q: "What do both ceramic packages include?", a: "Both combine single-stage machine polishing with a ceramic coating and a full interior and exterior detail. The Signature uses a 3-year coating. The Ultimate uses a 7-year, 10H system." },
  { q: "Can I add a coating to another package?", a: "Yes. Coatings are available as optional extras: £80 for one year, £200 for three years and £280 for the 7-year 10H coating." },
  { q: "How do I look after the coating?", a: "Regular maintenance helps preserve coating performance and maintain gloss. Our Ceramic Coating Maintenance Detail uses suitable pH-neutral products and starts from £44." },
  { q: "Where is the work carried out?", a: "At your home or workplace, where suitable working conditions are available." },
];

export default function CeramicCoating() {
  return (
    <>
      <PageHead image="/images/mono/page-ceramic-coating.webp" alt="Water droplets beading on coated silver paint" trail={[{ href: "/ceramic-coating", label: "Ceramic coating" }]} title="Ceramic coating">
        <p>Durable protection that is easier to maintain. Choose a 3-year coating or a 7-year, 10H system, both combined with single-stage machine polishing.</p>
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
            <tbody>{compare.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="note">
          Coating prices as extras: {extras.filter((e) => e.coating).map((e) => `${e.name.replace(" ceramic coating", "")} ${range(...e.price!)}`).join(", ")}. Glass £52 and wheels £52.
        </p>
      </section>

      <section className="section raised" aria-labelledby="options-title">
        <div className="section-head"><div><h2 id="options-title">Ceramic packages and maintenance</h2></div></div>
        <div className="grid-3">{["signature", "ultimate", "coating-maintenance"].map((id) => <ServiceCard key={id} page={pageById(id)} />)}</div>
      </section>

      <section className="section" aria-labelledby="faqs-title">
        <div className="split">
          <div><p className="eyebrow">Questions</p><h2 id="faqs-title">Ceramic coating questions</h2></div>
          <FaqList items={faqs} schema />
        </div>
      </section>
      <CtaBand title="Ready to protect your paint?" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
