import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";
import styles from "./ui.module.css";

export function PageHead({ trail, title, image, alt, compact, children }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <section className={`section dark ${styles.head}`} data-compact={compact}>
      <Breadcrumbs trail={trail} />
      <div>
        <div>
          <h1>{words.join(" ")} <em>{last}.</em></h1>
          <div className="lead">{children}</div>
        </div>
        <div className={`wipe ${styles.cover}`}>
          <Image src={image} alt={alt} fill preload sizes="(max-width: 800px) 94vw, (max-width: 1360px) 46vw, 600px" />
        </div>
      </div>
    </section>
  );
}
