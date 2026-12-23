import Image from "next/image";
import { notFound } from "next/navigation";
import { PriceCard } from "@/components/service/PriceCard";
import { PriceRows } from "@/components/service/PriceRows";
import { ServiceCard } from "@/components/service/ServiceCard";
import styles from "@/components/service/service.module.css";
import { Steps } from "@/components/service/Steps";
import { Extras } from "@/components/sections/extras/Extras";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { bookingSteps, pageById, pageBySlug, priceLabel, serviceHref, servicePages } from "@/content/pages";
import { services, specialist } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const page = pageBySlug((await params).slug);
  return page ? pageMetadata({ path: serviceHref(page), title: page.title, description: page.description, image: page.image }) : {};
}

export default async function ServiceLanding({ params }: Props) {
  const page = pageBySlug((await params).slug);
  if (!page) notFound();
  const service = services.find((s) => s.id === page.id);

  return (
    <>
      <JsonLd data={serviceSchema(page)} />
      <section className={`section ${styles.hero}`}>
        <Breadcrumbs trail={[{ href: "/services", label: "Services" }, page.group === "package" ? { href: "/services/packages", label: "Packages" } : { href: "/services/specialist", label: "Specialist services" }, { href: serviceHref(page), label: page.label }]} />
        <div className={styles.heroGrid}>
          <div className={styles.photo}>
            <Image src={page.image} alt={page.alt} fill preload decoding="sync" sizes="(max-width: 900px) 100vw, 600px" />
          </div>
          <div>
            <p className="eyebrow">{page.tag}</p>
            <h1>{page.h1.replace(/(\d)-year/g, "$1\u2011year")}</h1>
            <p className="lead">{page.intro}</p>
            <ul className="chips">{page.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <PriceCard id={page.id} service={service} fallback={priceLabel(page.id)} />
          </div>
        </div>
      </section>

      <section className="section raised" aria-labelledby="about-title">
        <div className="split">
          <div>
            <p className="eyebrow">The service</p>
            <h2 id="about-title">About {page.label === "Interior PPF" ? page.label : page.label.toLowerCase()}</h2>
          </div>
          <div>
            <div className={styles.about}>
              <p>{service?.description ?? specialist.find((s) => s.id === page.id)?.text}</p>
              <p>{page.more}</p>
            </div>
            <dl className={styles.facts}>
              <div><dt>Suited to</dt><dd>{page.suits}</dd></div>
              <div><dt>Guide price</dt><dd>{priceLabel(page.id)}</dd></div>
              <div><dt>Where</dt><dd>At your home or workplace, where suitable working conditions are available.</dd></div>
              <div><dt>Final price</dt><dd>Agreed with you before work begins.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {service ? (
        <>
          <section id="included" className="section" aria-labelledby="included-title">
            <div className="section-head">
              <div>
                <p className="eyebrow">Included</p>
                <h2 id="included-title">Everything in this package</h2>
              </div>
            </div>
            <div className={styles.lists}>
              <div><h3>Exterior</h3><ul className="ticks">{service.exterior.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>Interior</h3><ul className="ticks">{service.interior.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </section>
          {service.prices && (
            <section className="section raised" aria-labelledby="prices-title">
              <div className="split">
                <div>
                  <p className="eyebrow">Prices</p>
                  <h2 id="prices-title">Guide prices by vehicle size</h2>
                  <p className="note">Heavily contaminated or neglected vehicles may cost more, and travel charges may apply outside our standard service area.</p>
                </div>
                <div className={`card ${styles.table}`}><PriceRows service={service} /></div>
              </div>
            </section>
          )}
        </>
      ) : (
        <section id="included" className="section" aria-labelledby="covers-title">
          <div className="split">
            <h2 id="covers-title">{page.covers?.title}</h2>
            <div className={styles.lists} data-single><ul className="ticks">{page.covers?.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>
      )}

      {page.extras && (
        <Extras title="Optional extras" text="Tick any to add them to your quote. The full list is on the prices page." only={page.extras} forService={page.id} />
      )}

      <section className="section" aria-labelledby="booking-title">
        <div className="split">
          <div>
            <p className="eyebrow">Booking</p>
            <h2 id="booking-title">How to book</h2>
          </div>
          <Steps items={bookingSteps} />
        </div>
      </section>

      <section className="section raised" aria-labelledby="faqs-title">
        <div className="split">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faqs-title">Common questions</h2>
          </div>
          <FaqList items={page.faqs} schema />
        </div>
      </section>

      <section className="section" aria-labelledby="related-title">
        <div className="section-head"><div><h2 id="related-title">Related services</h2></div></div>
        <div className="grid-3">{page.related.map((id) => <ServiceCard key={id} page={pageById(id)} />)}</div>
      </section>

      <CtaBand title="Get a price for your car" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." service={page.id} />
    </>
  );
}
