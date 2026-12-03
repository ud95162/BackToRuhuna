import { NextResponse } from "next/server";
import { SESSION_COOKIE, demoToken, isDemoLogin } from "@/lib/session";

/**
 * Member sign-in.
 *
 * 1. Demo account (see src/lib/session.ts) when demo mode is on.
 * 2. Otherwise forwards { email, password } to the Laravel API at
 *    MEMBERS_LOGIN_URL and expects { token: string } back.
 * The token is stored in an httpOnly cookie, never exposed to browser JS.
 */

const LOGIN_URL = process.env.MEMBERS_LOGIN_URL;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signedIn(token: string, remember: boolean) {
  const out = NextResponse.json({ ok: true });
  out.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: 60 * 60 * 24 * 30 } : {}), // 30 days, else a browser-session cookie
  });
  return out;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const password = String(body.password ?? "");
  const remember = body.remember === true || body.remember === "on";

  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (!password) return NextResponse.json({ error: "Please enter your password." }, { status: 422 });

  if (isDemoLogin(email, password)) return signedIn(demoToken(), remember);

  if (!LOGIN_URL) {
    return NextResponse.json({ error: "That email and password do not match." }, { status: 401 });
  }

  let res: Response;
  try {
    res = await fetch(LOGIN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch (err) {
    console.error("[auth] login API unreachable:", err);
    return NextResponse.json({ error: "We could not reach the sign-in service. Please try again." }, { status: 502 });
  }

  if (res.status === 401 || res.status === 422) {
    return NextResponse.json({ error: "That email and password do not match." }, { status: 401 });
  }
  const data = (await res.json().catch(() => ({}))) as { token?: string };
  if (!res.ok || !data.token) {
    console.error("[auth] login API error:", res.status);
    return NextResponse.json({ error: "Sign-in failed. Please try again." }, { status: 502 });
  }
  return signedIn(data.token, remember);
}
