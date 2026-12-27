"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { serviceName } from "@/lib/quote";
import { sizes } from "@/content/services";
import { useLive } from "@/lib/live";

const QuoteContext = createContext(null);

const STORE = "detail-circuit-quote";

/** One quote shared by every page. It survives a reload, and clears when the tab closes. */
export function QuoteProvider({ children }) {
  const [saved, setService] = useState("");
  const [size, setSize] = useState("small");
  const [extras, setExtras] = useState([]);

  const live = useLive();
  const allExtras = live.extras;
  // Dropped once we know it is no longer offered.
  const service = live.loaded && !serviceName(saved, live) ? "" : saved;

  // Contact details typed on the home page. Kept in memory only, never stored.
  const [draft, setDraft] = useState({});
  const [restored, setRestored] = useState(false);

  // Read after mount, so the first render matches the prerendered page.
  useEffect(() => {
    try {
      const kept = JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
      if (typeof kept.service === "string") setService(kept.service);
      if (sizes.some((s) => s.id === kept.size)) setSize(kept.size);
      if (Array.isArray(kept.extras)) setExtras(kept.extras.filter((id) => typeof id === "string"));
    } catch {
      // Storage blocked or unreadable: start with an empty quote.
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ service, size, extras }));
    } catch {
      // Storage blocked: the quote still works until the page is reloaded.
    }
  }, [restored, service, size, extras]);

  const toggleExtra = useCallback((id) => {
    const isCoating = (x) => allExtras.find((e) => e.id === x)?.coating;
    setExtras((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev.filter((x) => !(isCoating(id) && isCoating(x))), id],
    );
  }, [allExtras]);

  const value = useMemo(
    () => ({ draft, setDraft, service, size, extras, setService, setSize, toggleExtra }),
    [draft, service, size, extras, toggleExtra],
  );
  return <QuoteContext value={value}>{children}</QuoteContext>;
}

export function useQuote() {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote must be used inside QuoteProvider");
  return value;
}
