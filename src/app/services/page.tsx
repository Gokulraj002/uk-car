import { ServiceCard } from "@/components/service/ServiceCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { packagePages, specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/services",
  title: "Car Detailing Services, Herts & Essex | Detail Circuit",
  description:
    "Every Detail Circuit service: ceramic detailing, paint enhancement, valeting, PPF, window tinting and restoration across Hertfordshire and Essex.",
});

const groups = [
  { id: "packages", title: "Detailing packages", text: "Fixed packages with guide prices by vehicle size.", pages: packagePages },
  { id: "specialist", title: "Protection and restoration", text: "Assessed and quoted individually for your vehicle.", pages: specialistPages },
];

export default function Services() {
  return (
    <>
      <PageHead trail={[{ href: "/services", label: "Services" }]} title="Car detailing services, brought to you">
        <p>From routine maintenance valeting to paint enhancement, ceramic protection and specialist restoration. Open any service to see what is included.</p>
      </PageHead>
      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={i ? "section white" : "section"} aria-labelledby={`${g.id}-title`}>
          <div className="section-head"><div><h2 id={`${g.id}-title`}>{g.title}</h2><p>{g.text}</p></div></div>
          <div className="grid-3">{g.pages.map((p) => <ServiceCard key={p.id} page={p} />)}</div>
        </section>
      ))}
      <CtaBand title="Get a price for your car" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
