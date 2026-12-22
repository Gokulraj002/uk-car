import Image from "next/image";
import styles from "./Closing.module.css";

export function Closing() {
  return (
    <section id="closing" className={styles.closing} aria-labelledby="closing-title">
      <Image src="/images/studio-front.webp" alt="Black supercar in a dark studio, paint finished to a deep gloss" fill sizes="100vw" />
      <div className={styles.text}>
        <h2 id="closing-title" data-reveal>Ready when you are.</h2>
        <div data-reveal>
          <p>Tell us about your car and where it is. We will come back with a confirmed price.</p>
          <a href="#book" className="btn">Get a quote</a>
        </div>
      </div>
    </section>
  );
}
