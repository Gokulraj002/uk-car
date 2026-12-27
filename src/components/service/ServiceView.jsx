"use client";

import Image from "next/image";
import { PriceCard } from "@/components/service/PriceCard";
import { PriceRows } from "@/components/service/PriceRows";
import { ServiceCard } from "@/components/service/ServiceCard";
import styles from "@/components/service/service.module.css";
import { Steps } from "@/components/service/Steps";
import { Extras } from "@/components/sections/extras/Extras";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { serviceHref } from "@/content/pages";
import { LiveText, PriceLabel, useLive } from "@/lib/live";
import { ServiceMissing } from "./ServiceMissing";

/** The whole page for one service, whether it is built in or was added in the admin panel. */
export function ServiceView({ id }) {
  const { pages, services, specialist } = useLive();
  const page = pages.find((p) => p.id === id);
  if (!page) return <ServiceMissing />;
  const service = services.find((s) => s.id === id);
  const about = service?.description || specialist.find((s) => s.id === id)?.description || specialist.find((s) => s.id === id)?.text;
  const others = pages.filter((p) => p.group === page.group && p.id !== id).map((p) => p.id);
  const related = (page.related.length ? page.related : others).filter((x) => pages.some((p) => p.id === x)).slice(0, 3);

  return (
    <>
      <section className={`section ${styles.hero}`}>
        <Breadcrumbs trail={[{ href: "/services", label: "Services" }, page.group === "package" ? { href: "/services/packages", label: "Packages" } : { href: "/services/specialist", label: "Specialist services" }, { href: serviceHref(page), label: page.label }]} />
        <div className={styles.heroGrid}>
          <div className={styles.photo}>
            <Image src={page.image} alt={page.alt} fill preload decoding="sync" sizes="(max-width: 900px) 100vw, 600px" />
          </div>
          <div>
            {page.tag && <p className="eyebrow">{page.tag}</p>}
            <h1>{page.h1.replace(/(\d)-year/g, "$1\u2011year")}</h1>
            <p className="lead"><LiveText text={page.intro} /></p>
            <ul className="chips">{page.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <PriceCard id={page.id} />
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
              {about && <p><LiveText text={about} /></p>}
              {page.more && <p><LiveText text={page.more} /></p>}
            </div>
            <dl className={styles.facts}>
              {page.suits && <div><dt>Suited to</dt><dd>{page.suits}</dd></div>}
              <div><dt>Guide price</dt><dd><PriceLabel id={page.id} /></dd></div>
              <div><dt>Where</dt><dd>At your home or workplace, where suitable working conditions are available.</dd></div>
              <div><dt>Final price</dt><dd>Agreed with you before work begins.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {service ? (
        <>
          {(service.exterior.length > 0 || service.interior.length > 0) && <section id="included" className="section" aria-labelledby="included-title">
            <div className="section-head">
              <div>
                <p className="eyebrow">Included</p>
                <h2 id="included-title">Everything in this package</h2>
              </div>
            </div>
            <div className={styles.lists}>
              {service.exterior.length > 0 && <div><h3>Exterior</h3><ul className="ticks">{service.exterior.map((x) => <li key={x}>{x}</li>)}</ul></div>}
              {service.interior.length > 0 && <div><h3>Interior</h3><ul className="ticks">{service.interior.map((x) => <li key={x}>{x}</li>)}</ul></div>}
            </div>
          </section>}
          <PriceRows id={page.id} />
        </>
      ) : page.covers && (
        <section id="included" className="section" aria-labelledby="covers-title">
          <div className="split">
            <h2 id="covers-title">{page.covers.title}</h2>
            <div className={styles.lists} data-single><ul className="ticks">{page.covers.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </section>
      )}

      {service && page.extras?.length > 0 && (
        <Extras title="Optional extras" text="Tick any to add them to your quote. The full list is on the prices page." only={page.extras} forService={page.id} />
      )}

      <section className="section dark" aria-labelledby="booking-title">
        <div className="split">
          <div>
            <p className="eyebrow">Booking</p>
            <h2 id="booking-title">How to book</h2>
          </div>
          <Steps />
        </div>
      </section>

      {page.faqs.length > 0 && <section className="section raised" aria-labelledby="faqs-title">
        <div className="split">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faqs-title">Common questions</h2>
          </div>
          <FaqList items={page.faqs} schema />
        </div>
      </section>}

      {related.length > 0 && <section className="section" aria-labelledby="related-title">
        <div className="section-head"><div><h2 id="related-title">Related services</h2></div></div>
        <div className="grid-3">{related.map((x) => <ServiceCard key={x} id={x} />)}</div>
      </section>}

      <CtaBand service={page.id} />
    </>
  );
}
