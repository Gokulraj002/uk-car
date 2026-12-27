import Link from "next/link";
import { FullDetail } from "@/components/sections/home/FullDetail";
import { HomeExtras } from "@/components/sections/home/HomeExtras";
import { HomeQuestions } from "@/components/sections/home/HomeQuestions";
import { QuickBooking } from "@/components/sections/home/QuickBooking";
import { ServicePanels } from "@/components/sections/home/ServicePanels";
import { SizeGuide } from "@/components/sections/home/SizeGuide";
import { AreaMap } from "@/components/sections/area/Area";
import { ServiceGrid } from "@/components/service/ServiceGrid";
import { Steps } from "@/components/service/Steps";
import { Hero } from "@/components/sections/hero/Hero";
import styles from "@/components/sections/home/Home.module.css";
import { Work } from "@/components/sections/work/Work";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { compare } from "@/content/ceramic";
import { pageById, serviceHref } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { LiveText } from "@/lib/live";
import { businessSchema } from "@/lib/schema";
import { Paragraphs, Photo, Text, TextList } from "@/lib/text";

export const metadata = pageMetadata({
  path: "/",
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile car detailing, ceramic coating and paint enhancement across Hertfordshire and Essex. Clear guide prices from {coating-maintenance}. Build your quote online.",
});

const ceramic = [
  { id: "signature", name: "Signature Detail", column: 1 },
  { id: "ultimate", name: "Ultimate Detail", column: 2 },
];

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema()} />
      <Hero />

      <ServicePanels />

      <section className="section" aria-label="Questions and booking" data-hides-quote>
        <div className={styles.concierge}>
          <div className={styles.questions}>
            <p className="eyebrow">Before you book</p>
            <h2>Common questions</h2>
            <HomeQuestions />
            <Link href="/faqs" className="link">View all FAQs</Link>
          </div>
          <div className={`dark ${styles.book}`} id="book">
            <p className="eyebrow">Step 01 / 02</p>
            <h2>Request a booking</h2>
            <QuickBooking />
          </div>
        </div>
      </section>

      <section className={styles.approach} aria-labelledby="approach-title">
        <div className={styles.approachPhoto}>
          <Photo k="approach.photo" fill sizes="100vw" />
          <div data-reveal>
            <p className="eyebrow">About Detail Circuit</p>
            <h2 id="approach-title"><Text k="approach.title" /></h2>
            <Paragraphs k="home.about" className={styles.aboutText} />
            <Link href="/about" className="link">Our approach</Link>
          </div>
        </div>
        <ul>
          {[1, 2, 3].map((n) => <li key={n} data-reveal><h3><Text k={`approach.${n}.title`} /></h3><p><Text k={`approach.${n}.text`} /></p></li>)}
        </ul>
      </section>

      <section className={`dark ${styles.wide}`} aria-labelledby="ceramic-title">
        <div className="wipe" data-reveal><Photo k="home.ceramic.photo" fill sizes="100vw" /></div>
        <div>
          <p className="eyebrow">Ceramic coating</p>
          <h2 id="ceramic-title"><Text k="home.ceramic.title" /></h2>
          <Paragraphs k="home.ceramic.text" />
          <div className="actions"><Link href="/ceramic-coating" className="btn">See ceramic coating</Link></div>
        </div>
      </section>

      <section className="section" aria-labelledby="compare-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Compare</p>
            <h2 id="compare-title">Signature or <em>Ultimate.</em></h2>
          </div>
        </div>
        <div className={styles.versus}>
          {ceramic.map(({ id, name, column }) => (
            <article key={id} className={column === 2 ? "dark" : undefined} data-reveal>
              <h3>{name}</h3>
              <p className={styles.versusPrice}><LiveText text={compare[compare.length - 1][column]} /></p>
              <dl>
                {compare.slice(0, -1).map((row) => (
                  <div key={row[0]}><dt>{row[0]}</dt><dd data-extra={row[column] === "Optional extra"}>{row[column]}</dd></div>
                ))}
              </dl>
              <Link href={serviceHref(pageById(id))} className={column === 2 ? "btn" : "btn btn-quiet"}>See the {name}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section raised" aria-labelledby="full-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Inside and out</p>
            <h2 id="full-title"><Text k="home.covers.title" /></h2>
            <p><Text k="home.covers.text" /></p>
          </div>
          <Link href="/services/packages" className="link">See every package</Link>
        </div>
        <FullDetail />
      </section>

      <section className="section" aria-labelledby="size-title" data-hides-quote>
        <div className={styles.pricing}>
          <div>
            <p className="eyebrow">Prices</p>
            <h2 id="size-title">Which size is <em>my car?</em></h2>
            <h3>How pricing works</h3>
            <TextList k="home.pricing" />
            <Link href="/prices" className="link">See all prices</Link>
          </div>
          <SizeGuide />
        </div>
      </section>

      <section className="section raised" aria-labelledby="extras-title">
        <div className={styles.feature}>
          <div>
            <p className="eyebrow">Extras</p>
            <h2 id="extras-title"><Text k="home.extras.title" /></h2>
            <p><Text k="home.extras.text" /></p>
            <HomeExtras />
            <p className="note">Guide prices, which may depend on vehicle size and condition.</p>
            <div className="actions"><Link href="/prices#extras" className="btn btn-quiet">See all extras</Link></div>
          </div>
          <div className={`wipe ${styles.picture} ${styles.tall}`} data-reveal><Photo k="home.extras.photo" fill sizes="(max-width: 1000px) 100vw, 600px" /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="specialist-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Specialist services</p>
            <h2 id="specialist-title"><Text k="home.specialist.title" /></h2>
            <p><Text k="home.specialist.text" /></p>
          </div>
          <Link href="/services/specialist" className="link">See specialist services</Link>
        </div>
        <ServiceGrid group="specialist" />
      </section>

      <Work />

      <section className="section dark" aria-labelledby="how-title">
        <div className="split">
          <div>
            <p className="eyebrow">Booking</p>
            <h2 id="how-title">How to <em>book.</em></h2>
          </div>
          <Steps />
        </div>
      </section>

      <section className="section" aria-labelledby="coverage-title">
        <div className="split">
          <div>
            <p className="eyebrow">Service area</p>
            <h2 id="coverage-title"><Text k="home.area.title" /></h2>
            <p className="lead" style={{ marginBlock: "1.25rem" }}><Text k="home.area.text" /></p>
            <Link className="link" href="/areas">Check our coverage</Link>
          </div>
          <AreaMap />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
