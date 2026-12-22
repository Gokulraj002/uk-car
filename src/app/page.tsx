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
import { areaPages, packagePages, pageById, specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/",
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile car detailing, ceramic coating and paint enhancement across Hertfordshire and Essex. Clear guide prices from £44. Build your quote online.",
});

const facts = [
  { big: "From £44", text: "Clear guide prices for every vehicle size" },
  { big: "7 years", text: "Longest ceramic coating we apply, rated 10H" },
  { big: "2 counties", text: "Hertfordshire and Essex, plus nearby areas" },
  { big: "At yours", text: "Your driveway or workplace, where conditions suit" },
];

const booking = [
  { title: "Choose your service", text: "Pick a package, your vehicle size and any extras. The guide price updates as you go." },
  { title: "Send your details", text: "Tell us about the car, where it is and the date you would like." },
  { title: "We confirm", text: "We check availability and agree the final price with you before any work begins." },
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
            Detail Circuit is a professional vehicle detailing and automotive protection company. We use proven methods
            and quality products to improve the way your car looks, then help keep it that way.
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
              <p>A ceramic coating helps your paint hold its gloss and makes every wash easier. See how it goes on and which level suits your car.</p>
              <ul className="ticks">
                <li>Paint polished before it is coated</li>
                <li>Wheels and glass can be coated too</li>
                <li>Maintenance details to look after it</li>
              </ul>
              <div className="actions"><Link href="/ceramic-coating" className="btn">Compare coatings</Link></div>
            </div>
          </article>
          <article className={styles.feature}>
            <div className={styles.picture}><Image src="/images/headlight.webp" alt="Front of a black supercar with its headlight lit" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
            <div>
              <p className="eyebrow">Film, tint and restoration</p>
              <h2>Specialist work, quoted for your car</h2>
              <p>This work depends on the vehicle, the materials and the condition we find, so each job is assessed individually.</p>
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
            <h2 id="how-title">Three steps to a confirmed price</h2>
          </div>
          <Steps items={booking} />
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
          <div>
            <dt>Areas we cover</dt>
            <dd>
              <ul className="chips">
                {areaPages.map((a) => <li key={a.slug} style={{ padding: 0, border: 0 }}><Link href={`/areas/${a.slug}`}>{a.county}</Link></li>)}
              </ul>
            </dd>
          </div>
          <div><dt>Where we work</dt><dd>At your home or workplace. All we need is a suitable space.</dd></div>
          <div>
            <dt>Popular choices</dt>
            <dd className={styles.columns}>
              <ServiceLinks pages={["signature", "enhancement", "mini-valet"].map(pageById)} />
              <ServiceLinks pages={["ultimate", "coating-maintenance", "ppf-front"].map(pageById)} />
            </dd>
          </div>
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

      <CtaBand title="Ready when you are." text="Tell us about your car and where it is. We will come back with a confirmed price." />
    </>
  );
}
