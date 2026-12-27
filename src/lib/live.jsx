"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { site } from "@/config/site";
import { priceLabel, servicePages } from "@/content/pages";
import { extras, services, specialist } from "@/content/services";
import { gallery, reviews } from "@/content/work";
import { fillPrices } from "@/lib/quote";

/** What the build contains. Used until the admin data arrives, and if it never does. */
const built = { site, services, specialist, pages: servicePages, extras, gallery, reviews, text: {}, loaded: false };

const LiveContext = createContext(built);

const PAGE_FIELDS = ["label", "tag", "h1", "intro", "suits", "more", "image", "alt", "points", "extras", "faqs", "panel"];
const SERVICE_FIELDS = ["summary", "description", "exterior", "interior"];
const BLANK_PAGE = { tag: "", intro: "", suits: "", more: "", image: "/images/photo/studio-front.webp", alt: "", points: [], faqs: [], related: [] };
const BLANK_SERVICE = { summary: "", description: "", exterior: [], interior: [] };

/** Lays the admin panel's data over the built-in content. Services added there have no built-in part. */
function merge(live) {
  const text = live.text;
  const pick = (id, fields) => Object.fromEntries(fields.map((f) => [f, text[`service.${id}.${f}`]]).filter(([, v]) => v !== undefined));
  const shown = live.services.filter((s) => !text[`service.${s.id}.hidden`]);

  const list = (kind, from) =>
    shown.filter((s) => s.kind === kind).map((s) => ({
      ...BLANK_SERVICE, ...from.find((x) => x.id === s.id), ...pick(s.id, SERVICE_FIELDS),
      id: s.id, name: s.name, prices: s.prices, covers: s.covers,
    }));

  const pages = shown.map((s) => {
    const page = servicePages.find((p) => p.id === s.id);
    const words = pick(s.id, PAGE_FIELDS);
    const covered = text[`service.${s.id}.covers`];
    return {
      ...(page ?? { ...BLANK_PAGE, id: s.id, group: s.kind, label: s.name, h1: s.name, added: true }),
      ...words,
      // A replaced photo needs its own description, never the old one.
      ...(words.image && { alt: words.alt ?? "" }),
      ...(covered && { covers: { title: page?.covers?.title ?? "What it covers", items: covered } }),
    };
  });

  return {
    site: { ...site, ...live.contact },
    services: list("package", services),
    specialist: list("specialist", specialist),
    pages, text,
    extras: live.extras,
    gallery: live.gallery,
    reviews: live.reviews,
    loaded: true,
  };
}

/** Everything as last saved in the admin panel: services, prices, words, photos, contact details and reviews. */
export function LiveProvider({ children }) {
  const [data, setData] = useState(built);

  useEffect(() => {
    const stop = new AbortController();
    fetch("/api/site.php", { signal: stop.signal, headers: { Accept: "application/json" } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`site.php answered ${res.status}`))))
      .then((live) => setData(merge(live)))
      .catch(() => {
        // No PHP here (npm run dev) or the database is down: the built-in details stay.
        if (!stop.signal.aborted) setData({ ...built, loaded: true });
      });
    return () => stop.abort();
  }, []);

  return <LiveContext value={data}>{children}</LiveContext>;
}

export const useLive = () => useContext(LiveContext);

/** The pages of one kind of service, "package" or "specialist", leaving out hidden ones. */
export const usePages = (group) => useLive().pages.filter((p) => p.group === group);

/** "From £44", for one service. */
export function PriceLabel({ id }) {
  return priceLabel(id, useLive().services);
}

/** Text with price tokens, such as {signature} or {extra:ozone}. See fillPrices. */
export function LiveText({ text }) {
  return fillPrices(text, useLive());
}
