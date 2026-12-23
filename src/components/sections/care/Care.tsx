"use client";

import { useState } from "react";
import styles from "./Care.module.css";

const steps = [
  {
    photo: "mini-valet",
    title: "Foam and decontaminate",
    text: "Pre-wash, snow foam and a safe hand wash, then tar, insect and contaminant removal, with clay bar treatment where required.",
  },
  {
    photo: "enhancement",
    title: "Polish, prepare, coat",
    text: "Single-stage machine polishing lifts gloss and reduces light swirl marks. Then comes ceramic coating preparation and application.",
  },
  {
    photo: "ultimate",
    title: "Choose your protection",
    text: "Choose 3-year protection with our Signature Detail, or the 7-year 10H system with our Ultimate Detail. Regular maintenance helps preserve coating performance.",
  },
];

export function Care() {
  const [active, setActive] = useState(0);
  return (
    <section id="ceramic" className="section" aria-labelledby="ceramic-title">
      <div className="split">
        <div>
          <p className="eyebrow">Our process</p>
          <h2 id="ceramic-title">How we <em>protect your paint.</em></h2>
          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li key={step.title}>
                <h3>
                  <button type="button" aria-expanded={active === i} aria-controls={step.photo}
                    onClick={() => setActive(i)} aria-disabled={active === i}>
                    <span>0{i + 1}</span>{step.title}
                  </button>
                </h3>
                <p id={step.photo} hidden={active !== i}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <img className={styles.photo} src={`/images/photo/detail-${steps[active].photo}.webp`} width={615} height={405} alt="" />
      </div>
    </section>
  );
}
