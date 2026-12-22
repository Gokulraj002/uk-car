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
      <PageHead trail={[{ href: "/faqs", label: "FAQs" }]} title="Questions about booking and prices">
        <p>Each service page answers questions about that service. These cover everything else.</p>
      </PageHead>
      <section className="section" aria-label="Questions and answers"><FaqList items={faqs} schema /></section>
      <CtaBand title="Still have a question?" text="Add it to the notes on the quote form and we will answer it with your price." />
    </>
  );
}
