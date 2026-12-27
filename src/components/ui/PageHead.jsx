"use client";

import { Paragraphs, Photo, useValue } from "@/lib/text";
import { Breadcrumbs } from "./Breadcrumbs";
import styles from "./ui.module.css";

/** `k` is the page's name in content/texts.js, such as "prices". Children go under the introduction. */
export function PageHead({ k, trail, compact, children }) {
  const words = useValue(`${k}.title`).split(" ");
  const last = words.pop().replace(/\.$/, "");
  return (
    <section className={`section dark ${styles.head}`} data-compact={compact}>
      <Breadcrumbs trail={trail} />
      <div>
        <div>
          <h1>{words.join(" ")} <em>{last}.</em></h1>
          <div className="lead"><Paragraphs k={`${k}.text`} />{children}</div>
        </div>
        <div className={`wipe ${styles.cover}`}>
          <Photo k={`${k}.photo`} fill preload sizes="(max-width: 800px) 94vw, (max-width: 1360px) 46vw, 600px" />
        </div>
      </div>
    </section>
  );
}
