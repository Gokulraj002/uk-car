import { AreaMap } from "@/components/sections/area/Area";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";
import { TextList } from "@/lib/text";

export const metadata = pageMetadata({
  path: "/areas",
  title: "Areas We Cover: Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile vehicle detailing at your home or workplace across Hertfordshire, Essex and surrounding areas, subject to availability.",
});

export default function Areas() {
  return (
    <>
      <PageHead k="areas" trail={[{ href: "/areas", label: "Areas" }]} />
      <section className="section" aria-labelledby="where-title">
        <div className="split">
          <div>
            <h2 id="where-title">Planning <em>your visit.</em></h2>
            <TextList k="areas.points" className="ticks" style={{ marginTop: "1.25rem" }} />
          </div>
          <AreaMap />
        </div>
      </section>
      <CtaBand title="Get a price for your car" text="Send your vehicle details, address and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
