"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { site } from "@/config/site";
import { priceLabel } from "@/content/pages";
import { extras, services } from "@/content/services";
import { gallery, reviews } from "@/content/work";
import { fillPrices } from "@/lib/quote";

/** What the build contains. Used until the admin data arrives, and if it never does. */
const built = { site, services, extras, gallery, reviews };

const LiveContext = createContext(built);

/** Prices, extras, contact details, photos and reviews as last saved in the admin panel. */
export function LiveProvider({ children }) {
  const [data, setData] = useState(built);

  useEffect(() => {
    const stop = new AbortController();
    fetch("/api/site.php", { signal: stop.signal, headers: { Accept: "application/json" } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`site.php answered ${res.status}`))))
      .then((live) =>
        setData({
          site: { ...site, ...live.contact },
          services: services.map((s) => (s.id in live.prices ? { ...s, prices: live.prices[s.id] } : s)),
          extras: live.extras,
          gallery: live.gallery,
          reviews: live.reviews,
        }),
      )
      .catch(() => {
        // No PHP here (npm run dev) or the database is down: the built-in details stay.
      });
    return () => stop.abort();
  }, []);

  return <LiveContext value={data}>{children}</LiveContext>;
}

export const useLive = () => useContext(LiveContext);

/** "From £44", for one service. */
export function PriceLabel({ id }) {
  return priceLabel(id, useLive().services);
}

/** Text with price tokens, such as {signature} or {extra:ozone}. See fillPrices. */
export function LiveText({ text }) {
  return fillPrices(text, useLive());
}
