"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useQuote } from "./QuoteProvider";

/** Goes to the quote form with this service already chosen. */
export function QuoteLink({ service, className = "btn", children }: { service: string; className?: string; children: ReactNode }) {
  const { setService } = useQuote();
  return <Link href="/quote" className={className} onClick={() => setService(service)}>{children}</Link>;
}
