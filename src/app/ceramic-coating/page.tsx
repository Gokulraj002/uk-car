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
    "Compare 3-year and 7-year 10H ceramic coatings for paint, wheels and glass, applied at your home in Hertfordshire or Essex. Packages from £400.",
  image: "/images/water-beading.webp",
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
  { q: "What does a ceramic coating do?", a: "It forms a protective layer on the paint that helps it hold its gloss, sheds water and makes washing easier. It does not stop stone chips or make the car scratch-proof." },
  { q: "Why is the car polished first?", a: "The coating locks in whatever is underneath. Polishing first lifts the gloss and reduces light swirl marks, so you are protecting paint that looks its best." },
  { q: "Can I have a coating without a full package?", a: "Coatings are listed as extras: £80 for one year, £200 for three and £280 for seven. The paint still has to be clean and prepared, so tell us about its condition and we will confirm what your car needs." },
  { q: "Where do you apply it?", a: "At your home or workplace, where conditions are suitable. We will talk through the space you have before confirming the booking." },
];

export default function CeramicCoating() {
  return (
    <>
      <PageHead trail={[{ href: "/ceramic-coating", label: "Ceramic coating" }]} title="Ceramic coating in Hertfordshire and Essex">
        <p>Gloss that lasts and paint that is easier to wash. We polish the car first, then apply a 3-year or 7-year coating at your home or workplace.</p>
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

      <section className="section white" aria-labelledby="options-title">
        <div className="section-head"><div><h2 id="options-title">Choose, then look after it</h2></div></div>
        <div className="grid-3">{["signature", "ultimate", "coating-maintenance"].map((id) => <ServiceCard key={id} page={pageById(id)} />)}</div>
      </section>

      <section className="section" aria-labelledby="faqs-title">
        <div className="split">
          <div><p className="eyebrow">Questions</p><h2 id="faqs-title">Ceramic coating questions</h2></div>
          <FaqList items={faqs} schema />
        </div>
      </section>
      <CtaBand title="Ready to protect your paint?" text="Tell us about the car and its paint. We will confirm the right coating and the price." />
    </>
  );
}
