import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHead } from "@/components/ui/PageHead";
import { faqs } from "@/content/faqs";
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
      <PageHead image="/images/page-faqs.webp" alt="Microfibre towels and brushes prepared for detailing" trail={[{ href: "/faqs", label: "FAQs" }]} title="Your questions">
        <p>Find out how we price your car, what to expect on the day and how to care for the finish.</p>
      </PageHead>
      <section className="section" aria-label="Questions and answers">
        <div className="split">
          <div><p className="eyebrow">Before your visit</p><h2>Prices &amp; <em>booking.</em></h2></div>
          <FaqList items={[...faqs.slice(0, 3), faqs[6]]} schema={faqs} />
        </div>
        <div className="split" style={{ marginTop: "var(--section)" }}>
          <div><p className="eyebrow">Aftercare</p><h2>Paint &amp; <em>protection.</em></h2></div>
          <FaqList items={faqs.slice(3, 6)} />
        </div>
      </section>
      <CtaBand title="Ready to book?" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
