import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import styles from "./ui.module.css";

type Props = {
  trail: Crumb[];
  title: string;
  image: string;
  alt: string;
  compact?: boolean;
  children: ReactNode;
};

export function PageHead({ trail, title, image, alt, compact, children }: Props) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <section className={`section ${styles.head}`} data-compact={compact}>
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
