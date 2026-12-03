import { NextResponse } from "next/server";

/**
 * Receives the contact form.
 *
 * Set CONTACT_WEBHOOK_URL to forward each message (JSON) to the Laravel API,
 * a form service or an email relay. Without it, messages are only logged in
 * development; in production the route answers 503 so no message is silently lost.
 */

const WEBHOOK = process.env.CONTACT_WEBHOOK_URL;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success to bots.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 100) return NextResponse.json({ error: "Please enter your name." }, { status: 422 });
  if (!EMAIL_RE.test(email) || email.length > 200) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (subject.length > 150) return NextResponse.json({ error: "Subject is too long." }, { status: 422 });
  if (message.length < 10 || message.length > 3000) return NextResponse.json({ error: "Please write a message of 10 to 3000 characters." }, { status: 422 });

  const payload = { name, email, subject, message, receivedAt: new Date().toISOString() };

  if (!WEBHOOK) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] (dev, not sent anywhere)", payload);
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] CONTACT_WEBHOOK_URL is not set; message not delivered");
    return NextResponse.json({ error: "Messages cannot be sent right now. Please try again later." }, { status: 503 });
  }

  try {
    const res = await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] webhook failed:", err);
    return NextResponse.json({ error: "We could not send your message. Please try again." }, { status: 502 });
  }
}
