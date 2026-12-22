import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { QuoteBar } from "@/components/quote/QuoteBar";
import { QuoteProvider } from "@/components/quote/QuoteProvider";
import { About } from "@/components/sections/about/About";
import { Area } from "@/components/sections/area/Area";
import { Booking } from "@/components/sections/booking/Booking";
import { Care } from "@/components/sections/care/Care";
import { Closing } from "@/components/sections/closing/Closing";
import { Extras } from "@/components/sections/extras/Extras";
import { Faq } from "@/components/sections/faq/Faq";
import { Hero } from "@/components/sections/hero/Hero";
import { Packages } from "@/components/sections/packages/Packages";
import { Specialist } from "@/components/sections/specialist/Specialist";
import { Work } from "@/components/sections/work/Work";
import { Reveal } from "@/components/ui/Reveal";
import { getSchema } from "@/lib/schema";

export default function Home() {
  return (
    <QuoteProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getSchema()).replace(/</g, "\\u003c") }}
      />
      <a href="#packages" className="skip">Skip to packages and prices</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Packages />
        <Care />
        <Extras />
        <Specialist />
        <Work />
        <Area />
        <Booking />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <QuoteBar />
      <Reveal />
    </QuoteProvider>
  );
}
