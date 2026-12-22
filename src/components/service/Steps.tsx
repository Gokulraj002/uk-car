import styles from "./service.module.css";

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className={styles.steps}>
      {items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
    </ol>
  );
}
