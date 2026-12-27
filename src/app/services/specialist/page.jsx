import Link from "next/link";
import { ServiceCard } from "@/components/service/ServiceCard";
import { AddedServices } from "@/components/service/ServiceGrid";
import { PageHead } from "@/components/ui/PageHead";
import { CtaBand } from "@/components/ui/CtaBand";
import { specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/services/specialist",
  title: "Paint protection film, window tint and restoration | Detail Circuit",
  description: "Explore specialist treatments for glass, interior trim, headlights, paintwork and classic cars. Each job is assessed individually.",
  image: "/images/photo/page-specialist.webp",
});

export default function Specialist() {
  return (
    <>
      <PageHead k="specialist" trail={[{ href: "/services", label: "Services" }, { href: "/services/specialist", label: "Specialist services" }]}>
        <Link className="link" href="#restoration">Explore restoration</Link>
      </PageHead>
      <section className="section">
        <div className="section-head"><h2>Film and tint</h2></div>
        <div className="grid-3">{specialistPages.slice(0, 3).map(page => <ServiceCard key={page.id} id={page.id} />)}</div>
      </section>
      <section id="restoration" className="section raised">
        <div className="section-head"><h2>Restoration</h2></div>
        <div className="grid-3">{specialistPages.slice(3).map(page => <ServiceCard key={page.id} id={page.id} />)}</div>
      </section>
      <AddedServices group="specialist" title="More services" />
      <CtaBand title="Tell us about your car" text="Include the make, model and the area you’d like us to inspect in your enquiry." />
    </>
  );
}
