import Image from "next/image";
import Link from "next/link";
import { PackageGuide } from "@/components/sections/home/PackageGuide";
import { AreaMap } from "@/components/sections/area/Area";
import { Steps } from "@/components/service/Steps";
import { Hero } from "@/components/sections/hero/Hero";
import styles from "@/components/sections/home/Home.module.css";
import { ServiceLinks } from "@/components/sections/prices/ServiceLinks";
import { Work } from "@/components/sections/work/Work";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/content/faqs";
import { bookingSteps, specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/",
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile car detailing, ceramic coating and paint enhancement across Hertfordshire and Essex. Clear guide prices from £44. Build your quote online.",
});

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema()} />
      <Hero />

      <PackageGuide />

      <section className="section white" aria-label="Protection">
        <div>
          <article className={styles.feature}>
            <div className={styles.picture}><Image src="/images/detail-signature.webp" alt="Water beading on coated silver paint" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
            <div>
              <p className="eyebrow">Ceramic coating</p>
              <h2>Three years or <em>seven?</em></h2>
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
            <div className={styles.picture}><Image src="/images/detail-ppf-front.webp" alt="Applying paint protection film to a silver bumper" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
            <div>
              <p className="eyebrow">Film, tint and restoration</p>
              <h2>Beyond <em>detailing.</em></h2>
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
            <h2 id="how-title">How to <em>book.</em></h2>
          </div>
          <Steps items={bookingSteps} />
        </div>
      </section>

      <section className="section" aria-labelledby="coverage-title">
        <div className="split">
          <div>
            <p className="eyebrow">Service area</p>
            <h2 id="coverage-title">At home or <em>at work.</em></h2>
            <p className="lead" style={{ marginBlock: "1.25rem" }}>We cover Hertfordshire, Essex and nearby areas. Share your postcode so we can check access, availability and any travel charges.</p>
            <Link className="link" href="/areas">Check our coverage</Link>
          </div>
          <AreaMap />
        </div>
      </section>

      <section className="section white" aria-labelledby="faqs-title">
        <div className="split">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faqs-title">Good to <em>know.</em></h2>
            <Link href="/faqs" className="link">Read all questions</Link>
          </div>
          <FaqList items={faqs.slice(0, 4)} />
        </div>
      </section>

      <CtaBand title="Ready when you are." text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
