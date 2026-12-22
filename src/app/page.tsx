import Image from "next/image";
import Link from "next/link";
import { ServiceCard } from "@/components/service/ServiceCard";
import { Steps } from "@/components/service/Steps";
import { Hero } from "@/components/sections/hero/Hero";
import styles from "@/components/sections/home/Home.module.css";
import { ServiceLinks } from "@/components/sections/prices/ServiceLinks";
import { Work } from "@/components/sections/work/Work";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/content/faqs";
import { bookingSteps, packagePages, specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/",
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile car detailing, ceramic coating and paint enhancement across Hertfordshire and Essex. Clear guide prices from £44. Build your quote online.",
});

const facts = [
  { big: "From £44", text: "Guide prices by vehicle size" },
  { big: "7 years", text: "Our longest ceramic coating, a 10H system" },
  { big: "2 counties", text: "Hertfordshire and Essex, plus surrounding areas" },
  { big: "At yours", text: "Your home or workplace, where conditions are suitable" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema()} />
      <Hero />

      <section className="section" aria-labelledby="about-title">
        <div className={styles.intro}>
          <h2 id="about-title">More gloss. More protection. Better care.</h2>
          <p className="lead">
            Detail Circuit is a professional vehicle detailing and automotive protection company specialising in premium
            car care, paint enhancement, ceramic coatings and vehicle restoration.
          </p>
        </div>
        <ul className={styles.facts}>
          {facts.map((f) => <li key={f.big} className="card"><strong>{f.big}</strong><span>{f.text}</span></li>)}
        </ul>
      </section>

      <section className="section white" aria-labelledby="packages-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Packages</p>
            <h2 id="packages-title">Pick the level of care your car needs</h2>
          </div>
          <Link href="/prices" className="link">Compare prices</Link>
        </div>
        <div className="grid-3">{packagePages.map((p) => <ServiceCard key={p.id} page={p} />)}</div>
      </section>

      <section className="section" aria-label="Protection">
        <div>
          <article className={styles.feature}>
            <div className={styles.picture}><Image src="/images/water-beading.webp" alt="Water beading on coated black paint" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
            <div>
              <p className="eyebrow">Ceramic coating</p>
              <h2>Protected for three years, or seven</h2>
              <p>Ceramic protection that is durable and easier to maintain. Choose a 3-year coating, or our 7-year, 10H system.</p>
              <ul className="ticks">
                <li>Combined with single-stage machine polishing</li>
                <li>Ceramic available for wheels and glass</li>
                <li>Maintenance details for coated cars</li>
              </ul>
              <div className="actions"><Link href="/ceramic-coating" className="btn">Compare coatings</Link></div>
            </div>
          </article>
          <article className={styles.feature}>
            <div className={styles.picture}><Image src="/images/headlight.webp" alt="Front of a black supercar with its headlight lit" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
            <div>
              <p className="eyebrow">Film, tint and restoration</p>
              <h2>Specialist work, quoted for your car</h2>
              <p>Assessed and quoted individually according to the vehicle, materials and work required.</p>
              <ServiceLinks pages={specialistPages} />
            </div>
          </article>
        </div>
      </section>

      <Work />

      <section className="section white" aria-labelledby="how-title">
        <div className="split">
          <div>
            <p className="eyebrow">Booking</p>
            <h2 id="how-title">How to book</h2>
          </div>
          <Steps items={bookingSteps} />
        </div>
      </section>

      <section className="section" aria-labelledby="glance-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Quick facts</p>
            <h2 id="glance-title">Detail Circuit at a glance</h2>
          </div>
        </div>
        <dl className={`card ${styles.glance}`}>
          <div><dt>Service area</dt><dd>Hertfordshire, Essex and surrounding areas, subject to availability. <Link href="/areas" className="link" style={{ minHeight: 0 }}>See the map</Link></dd></div>
          <div><dt>Where we work</dt><dd>At your home or workplace, where suitable working conditions are available.</dd></div>
          <div><dt>Prices</dt><dd>Guide prices based on vehicle size. They may vary with condition, contamination, access and the work required.</dd></div>
          <div><dt>Travel</dt><dd>Travel charges may apply outside the standard service area.</dd></div>
          <div><dt>Company</dt><dd>Detail Circuit Ltd, company number 16570428. <Link href="/about" className="link" style={{ minHeight: 0 }}>About us</Link></dd></div>
        </dl>
      </section>

      <section className="section white" aria-labelledby="faqs-title">
        <div className="split">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faqs-title">Good to know</h2>
            <Link href="/faqs" className="link">Read all questions</Link>
          </div>
          <FaqList items={faqs.slice(0, 4)} />
        </div>
      </section>

      <CtaBand title="Ready when you are." text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
