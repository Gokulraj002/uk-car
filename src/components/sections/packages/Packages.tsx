"use client";

import Image from "next/image";
import { useState } from "react";
import { SizePicker } from "@/components/quote/SizePicker";
import { useQuote } from "@/components/quote/QuoteProvider";
import { services, sizes, type Service, type SizeId } from "@/content/services";
import { money, sizeLabel } from "@/lib/quote";
import styles from "./Packages.module.css";

const priceFor = (s: Service, size: SizeId) => (s.prices && size !== "van" ? money(s.prices[size]) : "On request");
const featured = services.filter((s) => s.feature);
const others = services.filter((s) => !s.feature);

function AddButton({ service }: { service: Service }) {
  const { service: current, setService } = useQuote();
  return (
    <a href="#book" className="btn" onClick={() => setService(service.id)}>
      {current === service.id ? "In your quote" : "Add to my quote"}
      <span className="sr-only">: {service.name}</span>
    </a>
  );
}

function Details({ service: s, open, action }: { service: Service; open: boolean; action?: boolean }) {
  const { size } = useQuote();
  return (
    <div id={`${s.id}-panel`} className={styles.panel} data-open={open}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <p>{s.description}</p>
          <dl className={styles.prices}>
            {sizes.map((z) => (
              <div key={z.id} data-current={z.id === size}>
                <dt>{z.label}</dt>
                <dd>{priceFor(s, z.id)}</dd>
              </div>
            ))}
          </dl>
          {action && <AddButton service={s} />}
        </div>
        <div>
          <h4>Exterior</h4>
          <ul>{s.exterior.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h4>Interior</h4>
          <ul>{s.interior.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

export function Packages() {
  const { size } = useQuote();
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string) => setOpen(open === id ? null : id);

  return (
    <section id="packages" className="section" aria-labelledby="packages-title">
      <div className="section-head">
        <h2 id="packages-title" data-reveal>Packages and prices</h2>
        <p data-reveal>Pick your vehicle size and every price updates. Open a package to see exactly what is included.</p>
      </div>
      <div>
        <SizePicker name="package-size" legend="Your vehicle size" />

        <div className={styles.features}>
          {featured.map((s) => [
            <article key={s.id} id={s.id} className={styles.feature} data-reveal data-shot={s.id}>
              <Image src={s.feature!.image} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
              <div className={styles.body}>
                <h3>{s.name}</h3>
                <ul>{s.feature!.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className={styles.big}>
                  <span>{size === "van" ? "Van" : `Guide price, ${sizeLabel(size)?.toLowerCase()} car`}</span>
                  <strong data-request={priceFor(s, size) === "On request"}>{priceFor(s, size)}</strong>
                </p>
                <div className={styles.actions}>
                  <AddButton service={s} />
                  <button
                    type="button"
                    className={styles.more}
                    aria-expanded={open === s.id}
                    aria-controls={`${s.id}-panel`}
                    onClick={() => toggle(s.id)}
                  >
                    {open === s.id ? "Hide details" : "See everything included"}
                    <span className="sr-only">: {s.name}</span>
                  </button>
                </div>
              </div>
            </article>,
            <Details key={`${s.id}-details`} service={s} open={open === s.id} />,
          ])}
        </div>

        <div className={styles.list}>
          {others.map((s) => (
            <article key={s.id} id={s.id} className={styles.item}>
              <h3 className={styles.heading}>
                <button type="button" aria-expanded={open === s.id} aria-controls={`${s.id}-panel`} onClick={() => toggle(s.id)}>
                  <span className={styles.name}>
                    {s.name}
                    <span className={styles.summary}>{s.summary}</span>
                  </span>
                  <span className={styles.price} data-request={priceFor(s, size) === "On request"}>{priceFor(s, size)}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </button>
              </h3>
              <Details service={s} open={open === s.id} action />
            </article>
          ))}
        </div>
        <p className={styles.note}>
          All prices are guide prices in pounds sterling, based on vehicle size. Heavily contaminated or neglected
          vehicles may cost more, and travel charges may apply outside our standard service area.
        </p>
      </div>
    </section>
  );
}
