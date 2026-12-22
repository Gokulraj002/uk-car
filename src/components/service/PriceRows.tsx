"use client";

import { useQuote } from "@/components/quote/QuoteProvider";
import { sizes, type Service } from "@/content/services";
import { money } from "@/lib/quote";
import styles from "./service.module.css";

export function PriceRows({ service }: { service: Service }) {
  const { size } = useQuote();
  return (
    <table className={styles.rows}>
      <caption className="sr-only">Guide prices for {service.name} by vehicle size</caption>
      <thead><tr><th scope="col">Vehicle size</th><th scope="col">Guide price</th></tr></thead>
      <tbody>
        {sizes.map((z) => (
          <tr key={z.id} data-current={z.id === size}>
            <th scope="row">{z.label}<small>{z.examples}</small></th>
            <td>{service.prices && z.id !== "van" ? money(service.prices[z.id]) : "On request"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
