"use client";

import { sizes } from "@/content/services";
import { useQuote } from "./QuoteProvider";
import styles from "./SizePicker.module.css";

export function SizePicker({ name, legend }: { name: string; legend: string }) {
  const { size, setSize } = useQuote();
  return (
    <fieldset className={styles.picker}>
      <legend>{legend}</legend>
      <div className={styles.options}>
        {sizes.map((s) => (
          <label key={s.id}>
            <input type="radio" name={name} value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} />
            <span>{s.label}</span>
          </label>
        ))}
      </div>
      <p className={styles.examples} aria-live="polite">
        {sizes.find((s) => s.id === size)!.examples}
      </p>
    </fieldset>
  );
}
