import { formatQuote, getQuote, isCovered, serviceName, sizeLabel } from "./quote";

const MAX = { name: 100, phone: 30, email: 200, vehicle: 120, address: 300, date: 10, notes: 2000 };

/** Checks the form before it is sent. api/enquiry.php repeats these checks. */
export function parseEnquiry(input, live) {
  const { extras } = live;
  const raw = input && typeof input === "object" ? input : {};
  const text = (key) => (typeof raw[key] === "string" ? raw[key].trim().slice(0, MAX[key]) : "");

  const data = {
    service: String(raw.service ?? ""),
    size: String(raw.size ?? ""),
    extras: Array.isArray(raw.extras) ? extras.filter((e) => raw.extras.includes(e.id)).map((e) => e.id) : [],
    name: text("name").replace(/[\r\n]+/g, " "),
    phone: text("phone"),
    email: text("email"),
    vehicle: text("vehicle"),
    address: text("address"),
    date: text("date"),
    notes: text("notes"),
  };

  const errors = {};
  if (!serviceName(data.service, live)) errors.service = "Choose a service.";
  if (!sizeLabel(data.size)) errors.size = "Choose a vehicle size.";
  if (!data.name) errors.name = "Enter your name.";
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.phone = "Enter a phone number we can reach you on.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter an email address, like name@example.co.uk.";
  if (!data.vehicle) errors.vehicle = "Enter your vehicle's make and model.";
  if (!data.address) errors.address = "Enter the address or postcode for the work.";
  if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.date = "Choose a date from the calendar.";
  return { data, errors };
}

export function enquiryText(d, live) {
  const { extras, services } = live;
  const quote = getQuote(live, d.service, d.size, d.extras);
  const service = services.find((s) => s.id === d.service);
  const picked = extras.filter((e) => d.extras.includes(e.id) && !isCovered(service, e)).map((e) => e.name);
  const date = d.date
    ? new Date(`${d.date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "Flexible";
  return [
    `Service: ${serviceName(d.service, live)}`,
    `Vehicle: ${d.vehicle} (${sizeLabel(d.size)})`,
    `Extras: ${picked.join(", ") || "None"}`,
    `Guide price: ${formatQuote(quote)}`,
    quote.unpriced.length && quote.max > 0 ? `To be priced: ${quote.unpriced.join(", ")}` : "",
    `Preferred date: ${date}`,
    `Where: ${d.address}`,
    "",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    d.notes ? `\nNotes: ${d.notes}` : "",
  ]
    .filter((line, i) => line || i === 7)
    .join("\n");
}
