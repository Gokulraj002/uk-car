import { extras as builtExtras, services as builtServices, sizes } from "@/content/services";

export const isCovered = (service, extra) => {
  if (!service?.covers) return false;
  if (service.covers.includes(extra.id)) return true;
  // A shorter paint coating is pointless on top of a longer one.
  const years = (id) => Number(id.split("-")[1]);
  return !!extra.coating && service.covers.some((c) => /^ceramic-\d$/.test(c) && years(c) > years(extra.id));
};

/** Swapping an included coating for a longer one: we confirm the difference by hand. */
export const isUpgrade = (service, extra) =>
  !!extra.coating && !isCovered(service, extra) && !!service?.covers?.some((c) => /^ceramic-\d$/.test(c));

/** `live` holds the current services and extras (see lib/live). api/lib/quote.php does the same sum. */
export function getQuote({ services, specialist, extras }, serviceId, sizeId, extraIds) {
  const service = services.find((s) => s.id === serviceId);
  const quote = { min: 0, max: 0, unpriced: [] };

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
    if (extra.hidden || !extraIds.includes(extra.id) || isCovered(service, extra)) continue;
    const upgrade = isUpgrade(service, extra);
    if (!extra.price || upgrade) quote.unpriced.push(upgrade ? `Upgrade to ${extra.name}` : extra.name);
    else {
      quote.min += extra.price[0];
      quote.max += extra.price[1];
    }
  }
  return quote;
}

export const money = (n) => `£${n.toLocaleString("en-GB")}`;

export const range = (min, max) => (min === max ? money(min) : `${money(min)} to ${money(max)}`);

export const formatQuote = (q) => (q.max === 0 ? "Price on request" : range(q.min, q.max));

/** Undefined when the service is hidden or does not exist. */
export const serviceName = (id, { services, specialist }) => [...services, ...specialist].find((s) => s.id === id)?.name;

export const sizeLabel = (id) => sizes.find((s) => s.id === id)?.label;

export const extraPrice = (extra) => (extra?.price ? range(...extra.price) : "price on request");

/**
 * Puts current prices into text, so wording never disagrees with the price list.
 * {signature} is the lowest price of a package, {signature.all} a sentence with
 * every size, and {extra:ozone} the price of an extra.
 */
export function fillPrices(text, { services, extras } = { services: builtServices, extras: builtExtras }) {
  return text.replace(/\{(extra:)?([a-z0-9-]+)(\.all)?\}/g, (_, isExtra, id, all) => {
    if (isExtra) return extraPrice(extras.find((e) => e.id === id));
    const p = services.find((s) => s.id === id)?.prices;
    if (!all) return p ? money(Math.min(...Object.values(p))) : "a price we confirm on request";
    return p
      ? `Guide prices are ${money(p.small)} for a small car, ${money(p.medium)} for medium, ${money(p.large)} for large and ${money(p.xl)} for extra large. Vans are priced on application.`
      : "This package is priced on request.";
  });
}
