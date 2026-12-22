"use client";

import { useQuote } from "@/components/quote/QuoteProvider";

export function SpecialistLink({ id, name }: { id: string; name: string }) {
  const { setService } = useQuote();
  return (
    <a href="#book" className="link" onClick={() => setService(id)}>
      Ask for a quote<span className="sr-only"> for {name}</span>
    </a>
  );
}
