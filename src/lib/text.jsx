"use client";

import Image from "next/image";
import { textField } from "@/content/texts";
import { useLive } from "@/lib/live";
import { fillPrices } from "@/lib/quote";

/** What the admin panel last saved for this key, or the original from content/texts.js. */
export function useValue(k) {
  return useLive().text[k] ?? textField[k].value;
}

/** Text with *highlighted* words and {price} tokens. */
export function Rich({ text }) {
  const live = useLive();
  return fillPrices(text, live).split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

export const Text = ({ k }) => <Rich text={useValue(k)} />;

export const Paragraphs = ({ k, className }) =>
  useValue(k).split(/\n+/).filter((p) => p.trim()).map((p, i) => <p key={i} className={className}><Rich text={p} /></p>);

export const TextList = ({ k, className, style }) => (
  <ul className={className} style={style}>{useValue(k).map((x, i) => <li key={i}><Rich text={x} /></li>)}</ul>
);

/** A photo that can be replaced. `decorative` when the text beside it already says what it shows. */
export function Photo({ k, decorative, ...props }) {
  const { text } = useLive();
  const alt = text[k] ? (text[`${k}.alt`] ?? "") : textField[k].alt;
  return <Image {...props} src={text[k] ?? textField[k].value} alt={decorative ? "" : alt} />;
}
