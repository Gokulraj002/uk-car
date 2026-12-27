import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/faqs",
  title: "Mobile Car Detailing FAQs | Detail Circuit",
  description:
    "Answers about mobile detailing in Hertfordshire and Essex: where we work, how prices are set, vehicle sizes, ceramic coatings and booking.",
});

export default function Faqs() {
  return (
    <>
      <PageHead k="faqs-page" trail={[{ href: "/faqs", label: "FAQs" }]} />
      <section className="section" aria-label="Questions and answers">
        <div className="split">
          <div><p className="eyebrow">Before your visit</p><h2>Prices &amp; <em>booking.</em></h2></div>
          <FaqList k="faqs" group="booking" schema />
        </div>
        <div className="split" style={{ marginTop: "var(--section)" }}>
          <div><p className="eyebrow">Aftercare</p><h2>Paint &amp; <em>protection.</em></h2></div>
          <FaqList k="faqs" group="care" />
        </div>
      </section>
      <CtaBand title="Ready to book?" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
