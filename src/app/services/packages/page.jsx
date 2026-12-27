import Link from "next/link";
import { ServiceCard } from "@/components/service/ServiceCard";
import { AddedServices } from "@/components/service/ServiceGrid";
import { PageHead } from "@/components/ui/PageHead";
import { CtaBand } from "@/components/ui/CtaBand";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/services/packages",
  title: "Mobile detailing packages | Detail Circuit",
  description: "Compare a mini valet, deep clean, paint enhancement and ceramic detailing packages across Hertfordshire and Essex.",
  image: "/images/photo/page-packages.webp",
});

const groups = [
  { title: "Cleaning and maintenance", ids: ["mini-valet", "deep-clean", "coating-maintenance"] },
  { title: "Polishing and protection", ids: ["enhancement", "signature", "ultimate"] },
];

export default function Packages() {
  return (
    <>
      <PageHead k="packages" trail={[{ href: "/services", label: "Services" }, { href: "/services/packages", label: "Packages" }]}>
        <Link className="link" href="/prices">Compare prices by vehicle size</Link>
      </PageHead>
      {groups.map(({ title, ids }, index) => (
        <section className={index ? "section raised" : "section"} key={title}>
          <div className="section-head"><h2>{title}</h2></div>
          <div className="grid-3">{ids.map(id => <ServiceCard key={id} id={id} />)}</div>
        </section>
      ))}
      <AddedServices group="package" title="More packages" />
      <CtaBand title="Which package suits your car?" text="Tell us what you drive and what you want to improve. We’ll confirm the work and price with you." />
    </>
  );
}
