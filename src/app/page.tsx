import Image from "next/image";
import Link from "next/link";
import { QuickBooking } from "@/components/sections/home/QuickBooking";
import { ServicePanels } from "@/components/sections/home/ServicePanels";
import { SizeGuide } from "@/components/sections/home/SizeGuide";
import { AreaMap } from "@/components/sections/area/Area";
import { ServiceCard } from "@/components/service/ServiceCard";
import { Steps } from "@/components/service/Steps";
import { Hero } from "@/components/sections/hero/Hero";
import styles from "@/components/sections/home/Home.module.css";
import { Work } from "@/components/sections/work/Work";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { compare } from "@/content/ceramic";
import { faqs } from "@/content/faqs";
import { bookingSteps, pageById, serviceHref, specialistPages } from "@/content/pages";
import { extras, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { range } from "@/lib/quote";
import { businessSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/",
  title: "Mobile Car Detailing Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile car detailing, ceramic coating and paint enhancement across Hertfordshire and Essex. Clear guide prices from £44. Build your quote online.",
});

const approach = [
  { title: "Quality workmanship", text: "From routine maintenance valeting to advanced paint enhancement, ceramic protection and specialist restoration." },
  { title: "Professional products", text: "A 7-year, 10H ceramic coating system, and suitable pH-neutral products for cars that are already coated." },
  { title: "Attention to every detail", text: "Our Signature Detail includes the grilles, badges, trim, door shuts and exterior crevices." },
];

const ceramic = [
  { id: "signature", name: "Signature Detail", column: 1 },
  { id: "ultimate", name: "Ultimate Detail", column: 2 },
];

const signature = services.find((s) => s.id === "signature")!;
const covers = [
  { title: "Exterior", items: signature.exterior, image: "/images/photo/detail-deep-clean.webp", alt: "Rinsing foam off an alloy wheel" },
  { title: "Interior", items: signature.interior, image: "/images/photo/detail-ppf-interior.webp", alt: "Leather seats and centre console" },
];

const pricing = [
  "Prices are guide prices, based on vehicle size.",
  "Condition, contamination, access and the work required can change the price.",
  "Optional treatments and upgrades are charged separately.",
  "Your vehicle size may be adjusted after inspection.",
  "We agree the final price with you before work begins.",
];

const homeExtras = ["ceramic-wheel", "ceramic-glass", "leather-fabric", "engine-bay", "wet-vac", "ozone"].map((id) => extras.find((e) => e.id === id)!);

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
        <div className={`dark ${styles.questions}`}>
          <Image src="/images/navy/gloss-panel.webp" alt="" fill sizes="(max-width: 640px) 100vw, 50vw" />
          <h2>Questions</h2>
          <ul>{faqs.slice(0, 5).map((f) => <li key={f.q}><Link href="/faqs">{f.q}</Link></li>)}</ul>
          <Link href="/faqs" className="btn btn-quiet">See the answers</Link>
        </div>
        <div className={styles.book} id="book">
          <h2>Request a booking</h2>
          <QuickBooking />
        </div>
      </section>

      <section className={styles.approach} aria-labelledby="approach-title">
        <div className={styles.approachPhoto}>
          <Image src="/images/photo/pavilion.webp" alt="Silver sports car with a polished finish in a bright studio" fill sizes="100vw" />
          <div data-reveal>
            <p className="eyebrow">Our approach</p>
            <h2 id="approach-title">More gloss. More protection. <em>Better care.</em></h2>
          </div>
        </div>
        <ul>
          {approach.map((x) => <li key={x.title} data-reveal><h3>{x.title}</h3><p>{x.text}</p></li>)}
        </ul>
      </section>

      <section className={`dark ${styles.wide}`} aria-labelledby="ceramic-title">
        <div className="wipe" data-reveal><Image src="/images/navy/droplet.webp" alt="Single water droplet on a gloss-black surface" fill sizes="100vw" /></div>
        <div>
          <p className="eyebrow">Ceramic coating</p>
          <h2 id="ceramic-title">Three years or <em>seven.</em></h2>
          <p>
            Both ceramic packages start with a full interior and exterior detail and single-stage machine polishing. The
            Signature finishes with a 3-year coating. The Ultimate uses a 7-year, 10H system and protects wheels, glass
            and selected interior surfaces too.
          </p>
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
              <p className={styles.versusPrice}>{compare[compare.length - 1][column]}</p>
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
            <h2 id="full-title">What a full detail <em>covers.</em></h2>
            <p>This is what our Signature Detail includes.</p>
          </div>
          <Link href="/services/packages" className="link">See every package</Link>
        </div>
        <div className={styles.covers}>
          {covers.map((c) => (
            <div key={c.title}>
              <div className={`wipe ${styles.picture}`} data-reveal><Image src={c.image} alt={c.alt} fill sizes="(max-width: 760px) 100vw, 640px" /></div>
              <h3>{c.title}</h3>
              <ul className="ticks">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="size-title" data-hides-quote>
        <div className={styles.pricing}>
          <div>
            <p className="eyebrow">Prices</p>
            <h2 id="size-title">Which size is <em>my car?</em></h2>
            <h3>How pricing works</h3>
            <ul>{pricing.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link href="/prices" className="link">See all prices</Link>
          </div>
          <SizeGuide />
        </div>
      </section>

      <section className="section raised" aria-labelledby="extras-title">
        <div className={styles.feature}>
          <div>
            <p className="eyebrow">Extras</p>
            <h2 id="extras-title">Add a little <em>more.</em></h2>
            <p>Add any of these treatments to a detailing package.</p>
            <dl className={styles.extras}>
              {homeExtras.map((e) => <div key={e.id}><dt>{e.name}</dt><dd>{range(...e.price!)}</dd></div>)}
            </dl>
            <p className="note">Guide prices, which may depend on vehicle size and condition.</p>
            <div className="actions"><Link href="/prices#extras" className="btn btn-quiet">See all {extras.length} extras</Link></div>
          </div>
          <div className={`wipe ${styles.picture} ${styles.tall}`} data-reveal><Image src="/images/photo/page-ceramic-coating.webp" alt="Water droplets beading on coated silver paint" fill sizes="(max-width: 1000px) 100vw, 600px" /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="specialist-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">Specialist services</p>
            <h2 id="specialist-title">Protection and <em>restoration.</em></h2>
            <p>Assessed and quoted individually, according to the vehicle, materials and work required.</p>
          </div>
          <Link href="/services/specialist" className="link">See specialist services</Link>
        </div>
        <div className="grid-3">{specialistPages.map((p) => <ServiceCard key={p.id} page={p} />)}</div>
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

      <CtaBand title="Get a price for your car" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
