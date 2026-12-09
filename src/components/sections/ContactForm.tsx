"use client";

import { useState, type FormEvent } from "react";

const field =
  "min-h-12 w-full rounded-md border-[1.5px] border-line-strong bg-white px-4 text-[15px] text-ink placeholder:text-ink-subtle focus:border-maroon-700";
const label = "mb-1.5 block text-[13px] font-bold uppercase tracking-[0.1em] text-ink";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="rounded-lg border border-line bg-white p-8 shadow-card">
        <h2 className="m-0 mb-2 text-[24px] font-black uppercase">Message sent</h2>
        <p className="m-0 text-ink-muted">Thank you for getting in touch. We will reply as soon as we can.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={label}>Your Full Name</label>
          <input id="c-name" name="name" required minLength={2} maxLength={100} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="c-email" className={label}>Your Email Address</label>
          <input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-subject" className={label}>How Can We Help You?</label>
          <select id="c-subject" name="subject" defaultValue="General Inquiries" className={field}>
            {["Membership", "Fundraising & Contributions", "Project Funding", "Annual Gathering", "General Inquiries"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="c-message" className={label}>Your Message</label>
          <textarea id="c-message" name="message" required minLength={10} maxLength={3000} rows={6} className={`${field} py-3`} />
        </div>
        {/* Honeypot: hidden from people, filled in by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="c-website">Website</label>
          <input id="c-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      {error && <p role="alert" className="m-0 mt-5 text-[14px] font-semibold text-maroon-700">{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 inline-flex min-h-12 w-full cursor-pointer items-center justify-center rounded-md border-[1.5px] border-maroon-700 bg-transparent px-6 text-[13px] font-bold uppercase tracking-[0.12em] text-maroon-700 transition-colors hover:bg-maroon-700 hover:text-white disabled:cursor-wait disabled:opacity-60 sm:w-auto sm:text-[14px]"
      >
        {state === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
