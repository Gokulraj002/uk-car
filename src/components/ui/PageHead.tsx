import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import styles from "./ui.module.css";

export function PageHead({ trail, title, children }: { trail: Crumb[]; title: string; children: ReactNode }) {
  return (
    <section className={`section ${styles.head}`}>
      <Breadcrumbs trail={trail} />
      <div>
        <h1>{title}</h1>
        <div className="lead">{children}</div>
      </div>
    </section>
  );
}
