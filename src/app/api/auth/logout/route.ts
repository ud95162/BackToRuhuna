import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

/** Signs the member out and returns them to the login page. POST only, so links and prefetches can't sign anyone out. */
export async function POST(req: Request) {
  const out = NextResponse.redirect(new URL("/login", req.url), 303);
  out.cookies.delete(SESSION_COOKIE);
  return out;
}
