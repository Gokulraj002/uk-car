"use client";

import { services as builtServices } from "@/content/services";
import { useLive } from "@/lib/live";
import { Photo } from "@/lib/text";
import styles from "./Home.module.css";

/** Everything in the Signature Detail, inside and out. */
export function FullDetail() {
  const isSignature = (s) => s.id === "signature";
  const signature = useLive().services.find(isSignature) ?? builtServices.find(isSignature);
  return (
    <div className={styles.covers}>
      {[{ id: "exterior", title: "Exterior" }, { id: "interior", title: "Interior" }].map(({ id, title }) => (
        <div key={id}>
          <div className={`wipe ${styles.picture}`} data-reveal><Photo k={`home.${id}.photo`} fill sizes="(max-width: 760px) 100vw, 640px" /></div>
          <h3>{title}</h3>
          <ul className="ticks">{signature[id].map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
