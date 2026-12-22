import Image from "next/image";
import { nav, site, telHref } from "@/config/site";
import styles from "./Footer.module.css";

export function Footer() {
  const contact = [
    site.phone && { href: telHref(site.phone), label: site.phone },
    site.email && { href: `mailto:${site.email}`, label: site.email },
    site.whatsapp && { href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp" },
    site.instagram && { href: `https://www.instagram.com/${site.instagram}/`, label: `Instagram @${site.instagram}` },
  ].filter((c) => !!c);

  return (
    <footer className={`section ${styles.footer}`}>
      <div className={styles.top}>
        <Image src="/brand/logo.webp" alt="Detail Circuit Automotive Detailing" width={974} height={430} className={styles.logo} unoptimized />
        <nav aria-label="Footer" className={styles.nav}>
          {[...nav, { href: "#book", label: "Get a quote" }].map((i) => <a key={i.href} href={i.href}>{i.label}</a>)}
        </nav>
        <div className={styles.contact}>
          <p>Mobile detailing across Hertfordshire, Essex and surrounding areas, subject to availability.</p>
          {site.hours && <p>{site.hours}</p>}
          {contact.map((c) => <a key={c.href} href={c.href}>{c.label}</a>)}
        </div>
      </div>
      <p className={styles.legal}>
        © {new Date().getFullYear()} {site.legalName}. Registered in England and Wales, company number {site.companyNumber}.
        {site.registeredOffice && ` Registered office: ${site.registeredOffice}.`}
      </p>
    </footer>
  );
}
