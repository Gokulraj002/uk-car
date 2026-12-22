import Link from "next/link";
import { AreaMap } from "@/components/sections/area/Area";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { areaPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/areas",
  title: "Areas We Cover: Hertfordshire & Essex | Detail Circuit",
  description:
    "Detail Circuit brings mobile car detailing to homes and workplaces across Hertfordshire, Essex and surrounding areas, subject to availability.",
});

export default function Areas() {
  return (
    <>
      <PageHead trail={[{ href: "/areas", label: "Areas" }]} title="Mobile detailing across Hertfordshire and Essex">
        <p>We bring the detail to your driveway or workplace. All we need is a suitable space to work in.</p>
      </PageHead>
      <section className="section" aria-label="Service area map"><AreaMap /></section>
      <section className="section white" aria-labelledby="counties-title">
        <div className="section-head"><div><h2 id="counties-title">Choose your county</h2><p>Just outside both? Ask anyway. We cover surrounding areas subject to availability, and travel charges may apply.</p></div></div>
        <div className="grid-2">
          {areaPages.map((a) => (
            <div key={a.slug} className="card" style={{ padding: "clamp(1.25rem, 2.4vw, 2rem)" }}>
              <h3>{a.county}</h3>
              <p className="note" style={{ margin: ".6rem 0 1rem" }}>{a.towns.join(", ")}</p>
              <Link href={`/areas/${a.slug}`} className="link">Detailing in {a.county}</Link>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Check your postcode" text="Send us your postcode with your enquiry and we will confirm whether we can reach you." />
    </>
  );
}
