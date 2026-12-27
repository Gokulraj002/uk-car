"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useLive } from "@/lib/live";
import { ServiceView } from "./ServiceView";

export function AddedService() {
  const id = useSearchParams().get("service") ?? "";
  const { pages, loaded } = useLive();
  const name = pages.find((p) => p.id === id)?.label;

  useEffect(() => {
    if (name) document.title = `${name} | Detail Circuit`;
  }, [name]);

  // Leaves room while the details load, so the footer does not jump.
  return loaded ? <ServiceView id={id} /> : <div style={{ minHeight: "100vh" }} aria-busy="true" />;
}
