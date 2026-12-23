"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/config/site";
import { packagePages, serviceHref, specialistPages } from "@/content/pages";
import styles from "./Header.module.css";

const groups = [
  { title: "Packages", href: "/services/packages", pages: packagePages },
  { title: "Specialist services", href: "/services/specialist", pages: specialistPages },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const servicesItem = useRef<HTMLDivElement>(null);
  const close = () => {
    setOpen(false);
    setServices(false);
  };

  useEffect(() => {
    if (!open && !services) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (services ? servicesToggle : toggle).current?.focus();
      if (services) setServices(false);
      else setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!open && !servicesItem.current?.contains(e.target as Node)) setServices(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPointer);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPointer);
    };
  }, [open, services]);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia("(min-width: 1001px)");
    const onWide = () => wide.matches && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Detail Circuit, home" onClick={close}>
          <Image src="/brand/mark-dark.webp" alt="" width={562} height={240} className={styles.mark} loading="eager" unoptimized />
          <Image src="/brand/wordmark-dark.webp" alt="" width={1092} height={80} className={styles.word} loading="eager" unoptimized />
        </Link>
        <nav id="site-nav" className={styles.nav} data-open={open} aria-label="Main">
          <div ref={servicesItem} className={styles.services} onBlur={(e) => {
            if (!open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setServices(false);
          }}>
            <button
              ref={servicesToggle}
              type="button"
              aria-expanded={services}
              aria-controls="services-menu"
              data-current={!!current("/services")}
              onClick={() => setServices(!services)}
            >
              Services
            </button>
            <div id="services-menu" className={styles.menu} data-open={services}>
              {groups.map((g) => (
                <div key={g.title}>
                  <p><Link className="link" href={g.href} onClick={close}>{g.title} ↗</Link></p>
                  <ul>
                    {g.pages.map((p) => (
                      <li key={p.id}><Link href={serviceHref(p)} aria-current={current(serviceHref(p))} onClick={close}>{p.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link href="/services" className={styles.all} aria-current={current("/services") === "page" ? "page" : undefined} onClick={close}>See all services</Link>
            </div>
          </div>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)} onClick={close}>{item.label}</Link>
          ))}
        </nav>
        <Link href="/quote" className="btn btn-sm" onClick={close}>Book<span className={styles.wide}>&nbsp;a detail</span></Link>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
