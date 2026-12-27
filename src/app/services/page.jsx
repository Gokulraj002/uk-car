import Image from "next/image";
import Link from "next/link";
import { ServiceLinks } from "@/components/sections/prices/ServiceLinks";
import { PageHead } from "@/components/ui/PageHead";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/services",
  title: "Car Detailing Services, Herts & Essex | Detail Circuit",
  description: "Every Detail Circuit service, from mobile valeting to ceramic detailing, paint protection and restoration.",
});

const groups = [
  { id: "packages", title: "Detailing packages", group: "package" },
  { id: "specialist", title: "Specialist services", group: "specialist" },
];

export default function Services() {
  return (
    <>
      <PageHead k="services" trail={[{ href: "/services", label: "Services" }]}>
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
              <ServiceLinks group={group.group} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
