"use client";

import { sizes } from "@/content/services";
import { useQuote } from "./QuoteProvider";
import styles from "./SizePicker.module.css";

const profiles = {
  small: "M12 22V12L17 6H34L44 14L52 16L54 22",
  medium: "M7 22V11L12 6H33L44 14L55 16L57 22",
  large: "M3 22L4 14L13 12L21 6H36L46 13L59 16L61 22",
  xl: "M3 22V10L7 4H36L46 12L59 14L61 22",
  van: "M3 22V3H43L51 13L59 15L61 22",
};

export function SizePicker({ name, legend }: { name: string; legend: string }) {
  const { size, setSize } = useQuote();
  return (
    <fieldset className={styles.picker}>
      <legend>{legend}</legend>
      <div className={styles.options}>
        {sizes.map((s) => (
          <label key={s.id}>
            <input type="radio" name={name} value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} />
            <span>
              <svg viewBox="0 0 64 30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                <path d={profiles[s.id] + " Z"} />
                <circle cx="18" cy="22" r="4" fill="var(--surface)" />
                <circle cx="46" cy="22" r="4" fill="var(--surface)" />
              </svg>
              {s.label}
            </span>
          </label>
        ))}
      </div>
      <p className={styles.examples} aria-live="polite">
        {sizes.find((s) => s.id === size)!.examples}
      </p>
    </fieldset>
  );
}
