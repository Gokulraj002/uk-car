import Image from "next/image";
import styles from "./About.module.css";

const facts = [
  {
    title: "We come to you",
    text: "Mobile detailing at your home or workplace across Hertfordshire, Essex and surrounding areas, wherever conditions suit the work.",
  },
  {
    title: "From valet to restoration",
    text: "Routine maintenance valeting, paint enhancement, ceramic protection and specialist restoration.",
  },
  {
    title: "Agreed before we start",
    text: "Guide prices are on this page by vehicle size. We confirm the final figure with you before any work begins.",
  },
];

export function About() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <div className={styles.lead}>
        <h2 id="about-title" data-reveal>
          <span>More gloss.</span> <span>More protection.</span> <span>Better care.</span>
        </h2>
        <p>
          <span className={styles.lit}>
            Detail Circuit is a professional vehicle detailing and automotive protection company. We use proven methods
            and quality products to improve the way your car looks, then help keep it that way.
          </span>
        </p>
      </div>
      <div className={styles.scene}>
        <div className={styles.image}>
          <Image
            src="/images/studio-side.webp"
            alt="Side profile of a black supercar under studio lighting"
            fill
            sizes="100vw"
          />
        </div>
        <ul className={styles.facts}>
          {facts.map((f) => (
            <li key={f.title} data-reveal>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
