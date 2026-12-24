import { Extras } from "@/components/sections/extras/Extras";
import { PriceList } from "@/components/sections/prices/PriceList";
import { ServiceLinks } from "@/components/sections/prices/ServiceLinks";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/prices",
  title: "Car Detailing Prices, Herts & Essex | Detail Circuit",
  description:
    "Guide prices for mobile car detailing by vehicle size. Mini valet from {mini-valet}, paint enhancement from {enhancement}, ceramic packages from {signature}. Build your quote.",
});

export default function Prices() {
  return (
    <>
      <PageHead image="/images/photo/page-prices.webp" alt="A hatchback, saloon and SUV side by side" compact trail={[{ href: "/prices", label: "Prices" }]} title="Car detailing prices">
        <p>Choose your vehicle size, add a package and any extras, and your quote totals up as you go.</p>
      </PageHead>
      <section className="section" aria-label="Package prices">
        <PriceList />
        <p className="note">
          All prices are guide prices in pounds sterling, based on vehicle size. Heavily contaminated or neglected
          vehicles may cost more, and travel charges may apply outside our standard service area.
        </p>
      </section>
      <Extras title="Extras and upgrades" text="Add any of these to a package. Anything your package already covers is marked for you." />
      <section className="section" aria-labelledby="specialist-title">
        <div className="split">
          <div><h2 id="specialist-title">Priced for your car</h2><p className="note">Assessed and quoted individually according to the vehicle, materials and work required.</p></div>
          <div className="card" style={{ padding: ".25rem 1.5rem" }}><ServiceLinks pages={specialistPages} /></div>
        </div>
      </section>
      <CtaBand title="Ready to book?" text="Send your details and we will confirm availability and the final figure." />
    </>
  );
}
