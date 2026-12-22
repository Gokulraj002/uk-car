import { extras, services, sizes, specialist, type Extra, type Service, type SizeId } from "@/content/services";

export type Quote = {
  min: number;
  max: number;
  /** Items that still need a price from us. */
  unpriced: string[];
};

export const isCovered = (service: Service | undefined, extra: Extra) => {
  if (!service?.covers) return false;
  if (service.covers.includes(extra.id)) return true;
  // A shorter paint coating is pointless on top of a longer one.
  const years = (id: string) => Number(id.split("-")[1]);
  return !!extra.coating && service.covers.some((c) => /^ceramic-\d$/.test(c) && years(c) > years(extra.id));
};

/** Swapping an included coating for a longer one: we confirm the difference by hand. */
export const isUpgrade = (service: Service | undefined, extra: Extra) =>
  !!extra.coating && !isCovered(service, extra) && !!service?.covers?.some((c) => /^ceramic-\d$/.test(c));

export function getQuote(serviceId: string, sizeId: SizeId, extraIds: string[]): Quote {
  const service = services.find((s) => s.id === serviceId);
  const quote: Quote = { min: 0, max: 0, unpriced: [] };

  if (service) {
    const price = service.prices && sizeId !== "van" ? service.prices[sizeId] : null;
    if (price === null) quote.unpriced.push(service.name);
    else {
      quote.min += price;
      quote.max += price;
    }
  } else {
    const special = specialist.find((s) => s.id === serviceId);
    if (special) quote.unpriced.push(special.name);
  }

  for (const extra of extras) {
    if (!extraIds.includes(extra.id) || isCovered(service, extra)) continue;
    const upgrade = isUpgrade(service, extra);
    if (!extra.price || upgrade) quote.unpriced.push(upgrade ? `Upgrade to ${extra.name}` : extra.name);
    else {
      quote.min += extra.price[0];
      quote.max += extra.price[1];
    }
  }
  return quote;
}

export const money = (n: number) => `£${n.toLocaleString("en-GB")}`;

export const range = (min: number, max: number) => (min === max ? money(min) : `${money(min)} to ${money(max)}`);

export const formatQuote = (q: Quote) => (q.max === 0 ? "Price on request" : range(q.min, q.max));

export const serviceName = (id: string) =>
  services.find((s) => s.id === id)?.name ?? specialist.find((s) => s.id === id)?.name;

export const sizeLabel = (id: string) => sizes.find((s) => s.id === id)?.label;
