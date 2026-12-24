import { Booking } from "@/components/sections/booking/Booking";
import { Extras } from "@/components/sections/extras/Extras";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/quote",
  title: "Get a Car Detailing Quote, Herts & Essex | Detail Circuit",
  description:
    "Choose a service, vehicle size and extras to see your guide price, then send your details. We confirm availability and the final price before booking.",
});

export default function Quote() {
  return (
    <>
      <PageHead image="/images/photo/page-quote.webp" alt="Car key on a leather seat" compact trail={[{ href: "/quote", label: "Get a quote" }]} title="Get your quote">
        <p>Send us the details and a preferred date. We will check availability and confirm the price before anything is booked.</p>
      </PageHead>
      <Booking />
      <Extras title="Add extras to your quote" text="Tick anything you would like. Your total above updates straight away." />
    </>
  );
}
