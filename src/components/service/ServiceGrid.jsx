"use client";

import { useLive, usePages } from "@/lib/live";
import { ServiceCard } from "./ServiceCard";

/** Cards for every service of one kind. */
export function ServiceGrid({ group }) {
  return <div className="grid-3">{usePages(group).map((p) => <ServiceCard key={p.id} id={p.id} />)}</div>;
}

/** Services added in the admin panel, on the pages that sort the built-in ones by hand. */
export function AddedServices({ group, title }) {
  const added = useLive().pages.filter((p) => p.added && p.group === group);
  if (!added.length) return null;
  return (
    <section className="section" aria-label={title}>
      <div className="section-head"><h2>{title}</h2></div>
      <div className="grid-3">{added.map((p) => <ServiceCard key={p.id} id={p.id} />)}</div>
    </section>
  );
}
