import Image from "next/image";
import Link from "next/link";
import { nav, site, telHref } from "@/config/site";
import { areaPages, packagePages, serviceHref, specialistPages } from "@/content/pages";
import styles from "./Footer.module.css";

export function Footer() {
  const contact = [
    site.phone && { href: telHref(site.phone), label: site.phone },
    site.email && { href: `mailto:${site.email}`, label: site.email },
    site.whatsapp && { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp" },
    site.instagram && { href: `https://www.instagram.com/${site.instagram}/`, label: `Instagram @${site.instagram}` },
  ].filter((c) => !!c);

  const columns = [
    { title: "Packages", links: packagePages.map((p) => ({ href: serviceHref(p), label: p.label })) },
    { title: "Protection and restoration", links: specialistPages.map((p) => ({ href: serviceHref(p), label: p.label })) },
    {
      title: "Detail Circuit",
      links: [
        ...nav,
        ...areaPages.map((a) => ({ href: `/areas/${a.slug}`, label: a.county })),
        { href: "/quote", label: "Get a quote" },
      ],
    },
  ];

  return (
    <footer className={`section ${styles.footer}`}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Image src="/brand/logo.webp" alt="Detail Circuit Automotive Detailing" width={974} height={430} className={styles.logo} unoptimized />
          <p>Mobile detailing across Hertfordshire, Essex and surrounding areas, subject to availability.</p>
          {site.hours && <p>{site.hours}</p>}
          {contact.map((c) => <a key={c.href} href={c.href}>{c.label}</a>)}
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            <ul>{c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className={styles.legal}>
        © {new Date().getFullYear()} {site.legalName}. Registered in England and Wales, company number {site.companyNumber}.
        {site.registeredOffice && ` Registered office: ${site.registeredOffice}.`}
      </p>
    </footer>
  );
}
