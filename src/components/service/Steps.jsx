import { Text } from "@/lib/text";
import styles from "./service.module.css";

/** How every booking works. */
export function Steps() {
  return (
    <ol className={styles.steps}>
      {[1, 2, 3].map((n) => <li key={n}><h3><Text k={`steps.${n}.title`} /></h3><p><Text k={`steps.${n}.text`} /></p></li>)}
    </ol>
  );
}
