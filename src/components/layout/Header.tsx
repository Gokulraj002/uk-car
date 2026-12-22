"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/config/site";
import styles from "./Header.module.css";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const film = document.getElementById("top");
      setSolid(!!film && film.getBoundingClientRect().bottom < 120);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          setCurrent((c) => (isIntersecting ? href : c === href ? "" : c));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { href } of nav) {
      const section = document.querySelector(href);
      if (section) io.observe(section);
    }
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = matchMedia("(min-width: 1101px)");
    const onWide = () => wide.matches && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={styles.header} data-solid={solid || open}>
      <a href="#top" className={styles.logo} aria-label="Detail Circuit, back to top" onClick={() => setOpen(false)}>
        <Image src="/brand/mark.webp" alt="" width={562} height={240} className={styles.mark} loading="eager" unoptimized />
        <Image src="/brand/wordmark.webp" alt="" width={1092} height={80} className={styles.word} loading="eager" unoptimized />
      </a>
      <nav id="site-nav" className={styles.nav} data-open={open} aria-label="Main">
        {nav.map((item) => (
          <a key={item.href} href={item.href} aria-current={current === item.href ? "location" : undefined} onClick={() => setOpen(false)}>{item.label}</a>
        ))}
      </nav>
      <a href="#book" className={`btn btn-sm ${styles.cta}`} onClick={() => setOpen(false)}>Get a quote</a>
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
    </header>
  );
}
