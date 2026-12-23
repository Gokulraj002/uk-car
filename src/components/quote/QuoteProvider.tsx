"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { serviceName } from "@/lib/quote";
import { extras as allExtras, sizes, type SizeId } from "@/content/services";

/** Contact details typed on the home page. Kept in memory only, never stored. */
export type Draft = { name?: string; phone?: string; email?: string };

type QuoteState = {
  draft: Draft;
  setDraft: (draft: Draft) => void;
  service: string;
  size: SizeId;
  extras: string[];
  setService: (id: string) => void;
  setSize: (id: SizeId) => void;
  toggleExtra: (id: string) => void;
};

const QuoteContext = createContext<QuoteState | null>(null);

const STORE = "detail-circuit-quote";

/** One quote shared by every page. It survives a reload, and clears when the tab closes. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState("");
  const [size, setSize] = useState<SizeId>("small");
  const [extras, setExtras] = useState<string[]>([]);

  const [draft, setDraft] = useState<Draft>({});
  const [restored, setRestored] = useState(false);

  // Read after mount, so the first render matches the prerendered page.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
      if (serviceName(saved.service)) setService(saved.service);
      if (sizes.some((s) => s.id === saved.size)) setSize(saved.size);
      if (Array.isArray(saved.extras)) setExtras(allExtras.filter((e) => saved.extras.includes(e.id)).map((e) => e.id));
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

  const toggleExtra = useCallback((id: string) => {
    const isCoating = (x: string) => allExtras.find((e) => e.id === x)?.coating;
    setExtras((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev.filter((x) => !(isCoating(id) && isCoating(x))), id],
    );
  }, []);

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
