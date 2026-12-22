"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades in anything marked `data-reveal` as it scrolls into view. The hidden
 * state only applies once this has run, so content never depends on scripts.
 */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.reveal = "in";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of items) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.dataset.reveal = "wait";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of items) el.dataset.reveal = "in";
    };
  }, [path]);
  return null;
}
