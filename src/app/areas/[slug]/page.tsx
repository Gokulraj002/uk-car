import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaMap } from "@/components/sections/area/Area";
import { ServiceCard } from "@/components/service/ServiceCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { areaPages, pageById } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";
import { areaSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => areaPages.find((a) => a.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => areaPages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const area = find((await params).slug);
  return area ? pageMetadata({ path: `/areas/${area.slug}`, title: area.title, description: area.description }) : {};
}

export default async function Area({ params }: Props) {
  const area = find((await params).slug);
  if (!area) notFound();
  const other = find(area.other)!;

  return (
    <>
      <JsonLd data={areaSchema(area)} />
      <PageHead trail={[{ href: "/areas", label: "Areas" }, { href: `/areas/${area.slug}`, label: area.county }]} title={`Mobile car detailing in ${area.county}`}>
        <p>{area.intro}</p>
        <div className="actions" style={{ marginTop: "1.75rem" }}>
          <Link href="/quote" className="btn">Get a quote</Link>
          <Link href="/prices" className="btn btn-quiet">See prices</Link>
        </div>
      </PageHead>
      <section className="section" aria-labelledby="towns-title">
        <div className="split">
          <div>
            <h2 id="towns-title">Where we work in {area.county}</h2>
            <p className="note" style={{ marginBottom: "1.5rem" }}>Including these towns and the villages around them, subject to availability.</p>
            <ul className="chips">{area.towns.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <AreaMap highlight={area.county} />
        </div>
      </section>
      <section className="section white" aria-labelledby="picks-title">
        <div className="section-head"><div><h2 id="picks-title">Good choices for {area.county} cars</h2><p>{area.note}</p></div></div>
        <div className="grid-3">{area.services.map((id) => <ServiceCard key={id} page={pageById(id)} />)}</div>
        <p className="note"><Link href="/services" className="link">See all services</Link></p>
      </section>
      <CtaBand title={`Book a detail in ${area.county}`} text={`Send your postcode and vehicle and we will confirm the price. We cover ${other.county} too.`} />
    </>
  );
}
