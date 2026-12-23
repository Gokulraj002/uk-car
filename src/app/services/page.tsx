import Image from "next/image";
import Link from "next/link";
import { ServiceLinks } from "@/components/sections/prices/ServiceLinks";
import { PageHead } from "@/components/ui/PageHead";
import { packagePages, specialistPages } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/services",
  title: "Car Detailing Services, Herts & Essex | Detail Circuit",
  description: "Every Detail Circuit service, from mobile valeting to ceramic detailing, paint protection and restoration.",
});

const groups = [
  { id: "packages", title: "Detailing packages", pages: packagePages },
  { id: "specialist", title: "Specialist services", pages: specialistPages },
];

export default function Services() {
  return (
    <>
      <PageHead title="Detailing services" image="/images/photo/pavilion.webp" alt="Sports car with a polished finish in a studio"
        trail={[{ href: "/services", label: "Services" }]}>
        <p>Browse packages for regular care and ceramic protection, or choose a specialist treatment for a particular surface.</p>
        <Link className="link" href="/prices">Compare guide prices</Link>
      </PageHead>
      <section className="section" aria-label="Service categories">
        <div className="grid-2">
          {groups.map(group => (
            <article id={group.id} key={group.id}>
              <Link className="category" href={`/services/${group.id}`}>
                <Image src={`/images/photo/page-${group.id}.webp`} width={760} height={504} alt="" />
                <h2>{group.title} <span aria-hidden>↗</span></h2>
              </Link>
              <ServiceLinks pages={group.pages} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
