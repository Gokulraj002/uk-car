"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { extras as allExtras, type SizeId } from "@/content/services";

type QuoteState = {
  service: string;
  size: SizeId;
  extras: string[];
  setService: (id: string) => void;
  setSize: (id: SizeId) => void;
  toggleExtra: (id: string) => void;
};

const QuoteContext = createContext<QuoteState | null>(null);

/** One quote shared by the price list, the extras and the booking form. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState("");
  const [size, setSize] = useState<SizeId>("small");
  const [extras, setExtras] = useState<string[]>([]);

  const toggleExtra = useCallback((id: string) => {
    const isCoating = (x: string) => allExtras.find((e) => e.id === x)?.coating;
    setExtras((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev.filter((x) => !(isCoating(id) && isCoating(x))), id],
    );
  }, []);

  const value = useMemo(
    () => ({ service, size, extras, setService, setSize, toggleExtra }),
    [service, size, extras, toggleExtra],
  );
  return <QuoteContext value={value}>{children}</QuoteContext>;
}

export function useQuote() {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote must be used inside QuoteProvider");
  return value;
}
