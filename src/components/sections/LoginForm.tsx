"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

const field =
  "min-h-[52px] w-full rounded-md border-[1.5px] border-line-strong bg-white px-4 text-base text-ink placeholder:text-ink-subtle focus:border-maroon-700";
const label = "mb-2 block text-[12px] font-bold uppercase tracking-[0.16em] text-ink";

export function LoginForm({ next = "/portal" }: { next?: string }) {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Sign-in failed. Please try again.");
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed. Please try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="login-email" className={label}>Email Address</label>
        <input id="login-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor="login-password" className={label}>Password</label>
          <Link href="/contact" className="text-[13px] font-semibold text-maroon-700 underline-offset-4 hover:underline">
            Forgot Password?
          </Link>
        </div>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Your password"
            className={`${field} pr-14`}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className="absolute top-1/2 right-1.5 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-md border-0 bg-transparent text-ink-muted hover:text-maroon-700"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {show && <path d="M4 4l16 16" />}
            </svg>
          </button>
        </div>
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[14px] text-ink-muted">
        <input name="remember" type="checkbox" className="size-[18px] accent-maroon-700" />
        Keep Me Signed In
      </label>
      {error && (
        <p role="alert" className="m-0 rounded-md border border-maroon-100 bg-maroon-100/60 px-4 py-3 text-[14px] font-semibold text-maroon-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border-[1.5px] border-maroon-700 bg-maroon-700 px-6 text-[14px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-maroon-800 disabled:cursor-wait disabled:opacity-60"
      >
        {busy ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}
