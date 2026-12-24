"use client";

import { useLive } from "@/lib/live";
import { extraPrice } from "@/lib/quote";
import styles from "./Home.module.css";

const picks = ["ceramic-wheel", "ceramic-glass", "leather-fabric", "engine-bay", "wet-vac", "ozone"];

/** Six extras with their current prices. Any hidden in the admin panel are left out. */
export function HomeExtras() {
  const { extras } = useLive();
  const shown = picks.map((id) => extras.find((e) => e.id === id && !e.hidden)).filter(Boolean);
  return (
    <dl className={styles.extras}>
      {shown.map((e) => <div key={e.id}><dt>{e.name}</dt><dd>{extraPrice(e)}</dd></div>)}
    </dl>
  );
}
