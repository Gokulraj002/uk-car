"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SizePicker } from "@/components/quote/SizePicker";
import { useQuote } from "@/components/quote/QuoteProvider";
import { site, telHref } from "@/config/site";
import { extras as allExtras, services, specialist } from "@/content/services";
import { enquiryText, parseEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { formatQuote, getQuote, isCovered, range } from "@/lib/quote";
import styles from "./Booking.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "vehicle", label: "Vehicle make and model", type: "text", autoComplete: "off" },
  { name: "address", label: "Address or postcode for the work", type: "text", autoComplete: "street-address" },
] as const;

export function Booking() {
  const { service, setService, size, extras, toggleExtra } = useQuote();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState<Enquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [today, setToday] = useState<string>();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

  // Set after mount: a build-time date would go stale. en-CA gives YYYY-MM-DD.
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" })), []);
  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const chosen = services.find((s) => s.id === service);
  const quote = getQuote(service, size, extras);
  const picked = allExtras.filter((e) => extras.includes(e.id) && !isCovered(chosen, e));
  const hasItems = service !== "" || picked.length > 0;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const payload = { ...values, service, size, extras: picked.map((e) => e.id) };
    const { data, errors: found } = parseEnquiry(payload);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setSent(data);
    setCopied(false);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20_000),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const clear = (key: keyof Enquiry) => errors[key] && setErrors(({ [key]: _, ...rest }) => rest);
  const describe = (key: keyof Enquiry) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });
  const error = (key: keyof Enquiry) => errors[key] && <p id={`${key}-error`} className={styles.error}>{errors[key]}</p>;

  return (
    <section id="book" className="section light" aria-labelledby="book-title">
      <div className="section-head">
        <h2 id="book-title" data-reveal>Get your quote</h2>
        <p data-reveal>Send us the details and a preferred date. We will check availability and confirm the price before anything is booked.</p>
      </div>

      {status === "sent" && sent ? (
        <div ref={result} tabIndex={-1} className={styles.done} role="status">
          <h3>Thanks, {sent.name}. Your enquiry is on its way.</h3>
          <p>We will reply to {sent.email} or call {sent.phone} to confirm availability and your final price.</p>
          <button type="button" className="btn btn-dark" onClick={() => setStatus("idle")}>Send another enquiry</button>
        </div>
      ) : (
        <form ref={form} className={styles.layout} onSubmit={submit} noValidate>
          <div className={styles.fields}>
            <div className={styles.wide}>
              <label htmlFor="service">Service</label>
              <select id="service" name="service" value={service} {...describe("service")} onChange={(e) => { setService(e.target.value); clear("service"); }}>
                <option value="" disabled>Choose a service</option>
                <optgroup label="Packages">{services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</optgroup>
                <optgroup label="Specialist services">{specialist.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</optgroup>
              </select>
              {error("service")}
            </div>
            <div className={styles.wide}><SizePicker name="size" legend="Vehicle size" /></div>
            {fields.map((f) => (
              <div key={f.name} className={f.name === "address" ? styles.wide : undefined}>
                <label htmlFor={f.name}>{f.label}</label>
                <input id={f.name} name={f.name} type={f.type} autoComplete={f.autoComplete} required onChange={() => clear(f.name)} {...describe(f.name)} />
                {error(f.name)}
              </div>
            ))}
            <div>
              <label htmlFor="date">Preferred date <span>(optional)</span></label>
              <input id="date" name="date" type="date" min={today} onChange={() => clear("date")} {...describe("date")} />
              {error("date")}
            </div>
            <div className={styles.wide}>
              <label htmlFor="notes">Anything we should know? <span>(optional)</span></label>
              <textarea id="notes" name="notes" rows={4} maxLength={2000} />
            </div>
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="website">Leave this empty</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
          </div>

          <aside className={styles.summary} aria-label="Your quote">
            <h3>Your quote</h3>
            {hasItems ? (
              <ul>
                {service && (
                  <li>
                    <span>{chosen?.name ?? specialist.find((s) => s.id === service)?.name}</span>
                    <span>{chosen?.prices && size !== "van" ? range(chosen.prices[size], chosen.prices[size]) : "On request"}</span>
                  </li>
                )}
                {picked.map((e) => {
                  const open = quote.unpriced.some((u) => u.endsWith(e.name));
                  return (
                    <li key={e.id}>
                      <span>
                        {e.name}
                        <button type="button" onClick={() => toggleExtra(e.id)}>Remove<span className="sr-only"> {e.name}</span></button>
                      </span>
                      <span>{open || !e.price ? "To confirm" : range(...e.price)}</span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className={styles.empty}>Choose a service to see your guide price.</p>
            )}
            <a href="#extras" className="link">Add extras</a>
            {hasItems && (
              <div className={styles.total} aria-live="polite">
                <span>Guide price</span>
                <strong>{formatQuote(quote)}</strong>
                {quote.max > 0 && quote.unpriced.length > 0 && <small>Plus items we will price for you</small>}
              </div>
            )}
            <button type="submit" className="btn" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send enquiry"}
            </button>
            <p className={styles.privacy}>We use these details only to answer your enquiry and arrange your booking.</p>
            {status === "failed" && sent && (
              <div ref={result} tabIndex={-1} className={styles.failed} role="alert">
                <p><strong>Your enquiry was not sent.</strong> Your details are still here, so you can try again{site.phone || site.email || site.whatsapp ? " or contact us directly" : " or keep a copy"}.</p>
                <div>
                  {site.whatsapp && <a className="link" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(enquiryText(sent))}`}>Send on WhatsApp</a>}
                  {site.phone && <a className="link" href={telHref(site.phone)}>Call {site.phone}</a>}
                  {site.email && <a className="link" href={`mailto:${site.email}?subject=${encodeURIComponent("Detailing enquiry")}&body=${encodeURIComponent(enquiryText(sent))}`}>Email us</a>}
                  <button type="button" onClick={() => navigator.clipboard.writeText(enquiryText(sent)).then(() => setCopied(true), () => {})}>
                    {copied ? "Copied" : "Copy my enquiry"}
                  </button>
                </div>
              </div>
            )}
          </aside>
        </form>
      )}
    </section>
  );
}
