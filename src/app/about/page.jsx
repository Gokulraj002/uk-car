import Link from "next/link";
import styles from "@/components/sections/home/Home.module.css";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";
import { Paragraphs, Photo, Text, TextList } from "@/lib/text";

export const metadata = pageMetadata({
  path: "/about",
  title: "About Us: Mobile Detailing, Herts & Essex | Detail Circuit",
  description:
    "Detail Circuit is a professional vehicle detailing and automotive protection company working across Hertfordshire, Essex and surrounding areas.",
});

export default function About() {
  return (
    <>
      <PageHead k="about" trail={[{ href: "/about", label: "About" }]} />
      <section className="section" aria-label="Our approach">
        <div className={styles.feature}>
          <div className={`wipe ${styles.picture}`} data-reveal><Photo k="about.aim.photo" fill sizes="(max-width: 1000px) 100vw, 640px" /></div>
          <div>
            <h2><Text k="about.aim.title" /></h2>
            <Paragraphs k="about.aim.text" />
            <TextList k="about.aim.points" className="ticks" />
            <div className="actions"><Link href="/services" className="btn">See all services</Link></div>
          </div>
        </div>
      </section>
      <section className="section raised" aria-labelledby="mobile-title">
        <div className="split">
          <h2 id="mobile-title"><Text k="about.mobile.title" /></h2>
          <div><Paragraphs k="about.mobile.text" className="lead" /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
