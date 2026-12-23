"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useQuote } from "@/components/quote/QuoteProvider";
import { packagePages, specialistPages } from "@/content/pages";
import styles from "./Home.module.css";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

/** First step of a booking. The answers carry over to the full form on /quote. */
export function QuickBooking() {
  const { service, setService, setDraft } = useQuote();
  const router = useRouter();

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDraft(Object.fromEntries(fields.map((f) => [f.name, String(data.get(f.name) ?? "")])));
    router.push("/quote");
  }

  return (
    <form className={styles.quick} onSubmit={next}>
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={`quick-${f.name}`}>{f.label}</label>
          <input id={`quick-${f.name}`} name={f.name} type={f.type} autoComplete={f.autoComplete} />
        </div>
      ))}
      <div>
        <label htmlFor="quick-service">Service</label>
        <select id="quick-service" value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">Choose a service</option>
          <optgroup label="Packages">{packagePages.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</optgroup>
          <optgroup label="Specialist services">{specialistPages.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</optgroup>
        </select>
      </div>
      <button type="submit">Continue</button>
      <p>Next: your vehicle, address and preferred date.</p>
    </form>
  );
}
