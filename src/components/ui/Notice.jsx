"use client";

import { Text, useValue } from "@/lib/text";
import styles from "./ui.module.css";

/** The announcement bar. Hidden until a message is saved in the admin panel. */
export function Notice() {
  return useValue("notice") ? <p className={styles.notice}><Text k="notice" /></p> : null;
}
