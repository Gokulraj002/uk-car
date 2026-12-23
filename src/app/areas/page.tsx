import { AreaMap } from "@/components/sections/area/Area";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/areas",
  title: "Areas We Cover: Hertfordshire & Essex | Detail Circuit",
  description:
    "Mobile vehicle detailing at your home or workplace across Hertfordshire, Essex and surrounding areas, subject to availability.",
});

export default function Areas() {
  return (
    <>
      <PageHead image="/images/photo/page-areas.webp" alt="A silver car travelling through an English village" trail={[{ href: "/areas", label: "Areas" }]} title="Where we travel">
        <p>We cover Hertfordshire, Essex and surrounding areas, subject to availability.</p>
      </PageHead>
      <section className="section" aria-labelledby="where-title">
        <div className="split">
          <div>
            <h2 id="where-title">Planning <em>your visit.</em></h2>
            <ul className="ticks" style={{ marginTop: "1.25rem" }}>
              <li>At your home or workplace, where suitable working conditions are available</li>
              <li>Travel charges may apply outside the standard service area</li>
              <li>Give us the service address with your enquiry and we will confirm availability</li>
            </ul>
          </div>
          <AreaMap />
        </div>
      </section>
      <CtaBand title="Get a price for your car" text="Send your vehicle details, address and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
