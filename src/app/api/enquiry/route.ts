import { enquiryText, parseEnquiry } from "@/lib/enquiry";
import { serviceName } from "@/lib/quote";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  // Honeypot: people never see this field, bots fill it in.
  if (body?.website) return Response.json({ ok: true });

  const { data, errors } = parseEnquiry(body);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM) {
    console.error("Enquiry not sent: set RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM.");
    return Response.json({ ok: false }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: ENQUIRY_TO,
        reply_to: data.email,
        subject: `Enquiry: ${serviceName(data.service)}, ${data.name}`,
        text: enquiryText(data),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Enquiry email failed:", error);
    return Response.json({ ok: false }, { status: 502 });
  }
}
