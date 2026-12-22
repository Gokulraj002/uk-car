import Image from "next/image";
import Link from "next/link";
import styles from "@/components/sections/home/Home.module.css";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Us: Mobile Detailing, Herts & Essex | Detail Circuit",
  description:
    "Detail Circuit is a professional vehicle detailing and automotive protection company working across Hertfordshire, Essex and surrounding areas.",
});

export default function About() {
  return (
    <>
      <PageHead image="/images/page-about.webp" alt="A detailer brushing a chrome grille" trail={[{ href: "/about", label: "About" }]} title="Precision in every detail">
        <p>
          Detail Circuit is a professional vehicle detailing and automotive protection company specialising in premium
          car care, paint enhancement, ceramic coatings and vehicle restoration.
        </p>
      </PageHead>
      <section className="section" aria-label="Our approach">
        <div className={styles.feature}>
          <div className={styles.picture}><Image src="/images/detail-old-paint.webp" alt="Finishing silver paint with a microfibre cloth" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
          <div>
            <h2>How we <em>work.</em></h2>
            <p>
              To improve and preserve the appearance of vehicles through professional detailing methods, quality products
              and careful attention to detail. Our services range from routine maintenance valeting to advanced paint
              enhancement, ceramic protection and specialist restoration.
            </p>
            <ul className="ticks">
              <li>A hand wash before polishing</li>
              <li>Protection selected for the paintwork</li>
              <li>A final price agreed before work starts</li>
            </ul>
            <div className="actions"><Link href="/services" className="btn">See all services</Link></div>
          </div>
        </div>
      </section>
      <section className="section white" aria-labelledby="mobile-title">
        <div className="split">
          <h2 id="mobile-title">We come to you</h2>
          <p className="lead">
            We provide mobile vehicle detailing across Hertfordshire, Essex and surrounding areas, subject to
            availability. Work can be carried out at your home or workplace, where suitable working conditions are
            available. Travel charges may apply outside the standard service area.
          </p>
        </div>
      </section>
      <CtaBand title="Get a price for your car" text="Send your vehicle details and a preferred date. We agree the final price with you before work begins." />
    </>
  );
}
