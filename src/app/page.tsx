import Image from "next/image";
import Link from "next/link";
import { QuickBooking } from "@/components/sections/home/QuickBooking";
import { ServicePanels } from "@/components/sections/home/ServicePanels";
import { AreaMap } from "@/components/sections/area/Area";
import { Steps } from "@/components/service/Steps";
import { Hero } from "@/components/sections/hero/Hero";
import styles from "@/components/sections/home/Home.module.css";
import { Work } from "@/components/sections/work/Work";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/content/faqs";
import { bookingSteps } from "@/content/pages";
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

      <ServicePanels />

      <section className={styles.trio} aria-label="About, questions and booking" data-hides-quote>
        <div>
          <h2>About</h2>
          <p>
            Detail Circuit is a professional vehicle detailing and automotive protection company specialising in premium
            car care, paint enhancement, ceramic coatings and vehicle restoration.
          </p>
          <p>
            Our aim is to improve and preserve the appearance of vehicles through professional detailing methods, quality
            products and careful attention to detail.
          </p>
          <Link href="/about" className="btn btn-quiet">Read more</Link>
        </div>
        <div className={styles.questions}>
          <Image src="/images/mono/hand-finish.webp" alt="" fill sizes="(max-width: 640px) 100vw, 50vw" />
          <h2>Questions</h2>
          <ul>{faqs.slice(0, 5).map((f) => <li key={f.q}><Link href="/faqs">{f.q}</Link></li>)}</ul>
          <Link href="/faqs" className="btn btn-quiet">See the answers</Link>
        </div>
        <div className={styles.book} id="book">
          <h2>Request a booking</h2>
          <QuickBooking />
        </div>
      </section>

      <section className={styles.wide} aria-labelledby="ceramic-title">
        <div className="wipe" data-reveal><Image src="/images/mono/droplet.webp" alt="Single water droplet on a gloss-black surface" fill sizes="100vw" /></div>
        <div>
          <p className="eyebrow">Ceramic coating</p>
          <h2 id="ceramic-title">Three years or <em>seven.</em></h2>
          <p>Ceramic protection that is durable and easier to maintain. Choose a 3-year coating, or our 7-year, 10H system.</p>
          <ul className="ticks">
            <li>Combined with single-stage machine polishing</li>
            <li>Ceramic available for wheels and glass</li>
            <li>Maintenance details for coated cars</li>
          </ul>
          <div className="actions"><Link href="/ceramic-coating" className="btn">Compare coatings</Link></div>
        </div>
      </section>

      <Work />

      <section className="section raised" aria-labelledby="how-title">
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
            <p className="lead" style={{ marginBlock: "1.25rem" }}>We cover Hertfordshire, Essex and surrounding areas, subject to availability. Travel charges may apply outside the standard service area.</p>
            <Link className="link" href="/areas">Check our coverage</Link>
          </div>
          <AreaMap />
        </div>
      </section>
    </>
  );
}
