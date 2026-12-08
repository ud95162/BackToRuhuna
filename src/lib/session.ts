import "server-only";
import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Member session and portal data.
 *
 * DEMO MODE: until the Laravel members API exists, one hardcoded demo account
 * can sign in. Demo mode is on in development, and in production only when
 * ENABLE_DEMO_LOGIN=true. Turn it off before real members use the site.
 * Everything in DEMO_MEMBER below is made-up sample data.
 */

export const SESSION_COOKIE = "btr_session";

export const demoEnabled =
  process.env.NODE_ENV !== "production" || process.env.ENABLE_DEMO_LOGIN === "true";

/** Demo sign-in details (test values only, not a real account). */
export const DEMO_CREDENTIALS = { email: "tharindu@backtoruhuna.lk", password: "Tharindu&&2026" };
const DEMO_TOKEN = "demo-session";

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function isDemoLogin(email: string, password: string) {
  return (
    demoEnabled &&
    email.toLowerCase() === DEMO_CREDENTIALS.email &&
    safeEqual(password, DEMO_CREDENTIALS.password)
  );
}
export const demoToken = () => DEMO_TOKEN;

// ------------------------------------------------------------------ types

export type PortalData = {
  member: {
    name: string;
    firstName: string;
    degree: string;
    batch: number;
    department: string;
    role: string;
    location: string;
    memberId: string;
    memberSince: string; // ISO date
  };
  membership: {
    status: "active" | "lapsed";
    fee: { amount: number; currency: string; status: "paid" | "pending"; dueDate: string; period: string };
  };
  stats: { totalContributed: number; campaignsSupported: number; networkMembers: number };
  donations: { total: number; thisYear: number; yearLabel: string };
  campaigns: { slug: string; title: string; percent: number }[];
  events: { date: string; title: string; place: string }[];
  announcements: { date: string; title: string; text: string }[];
  activity: { date: string; title: string; detail: string; kind: "donation" | "membership" | "campaign" | "event" | "profile" }[];
};

const DEMO_MEMBER: PortalData = {
  member: {
    name: "Tharindu Fernando",
    firstName: "Tharindu",
    degree: "B.Sc. (Hons) in Zoology",
    batch: 2014,
    department: "Zoology",
    role: "Research Scientist",
    location: "Colombo, Sri Lanka",
    memberId: "BTR-2014-0567",
    memberSince: "2019-05-12",
  },
  membership: {
    status: "active",
    fee: { amount: 3000, currency: "LKR", status: "pending", dueDate: "2027-03-31", period: "2026/27" },
  },
  stats: { totalContributed: 315000, campaignsSupported: 3, networkMembers: 12500 },
  donations: { total: 315000, thisYear: 60000, yearLabel: "2026/27" },
  campaigns: [
    { slug: "science-library-renewal", title: "Science Library Renewal", percent: 69 },
    { slug: "laboratory-equipment-fund", title: "Laboratory Equipment Fund", percent: 28 },
    { slug: "first-year-bursary", title: "First-Year Bursary", percent: 100 },
  ],
  events: [
    { date: "2027-02-20", title: "Annual Alumni Meet 2027", place: "Faculty of Science, Wellamadama" },
    { date: "2027-03-08", title: "Alumni-Student Mentoring Session", place: "Online" },
  ],
  announcements: [
    {
      date: "2026-11-18",
      title: "Annual Alumni Meet: save the date",
      text: "The Annual Alumni Meet will be held on 20 February 2027 at the Faculty of Science. Registration opens soon.",
    },
  ],
  activity: [
    { date: "2026-10-20", title: "Made a donation", detail: "LKR 60,000 to Science Library Renewal", kind: "donation" },
    { date: "2026-03-31", title: "Membership renewed", detail: "Annual fee paid for 2025/26", kind: "membership" },
    { date: "2026-02-10", title: "Supported a campaign", detail: "Laboratory Equipment Fund", kind: "campaign" },
    { date: "2025-12-15", title: "Attended an event", detail: "Alumni webinar", kind: "event" },
    { date: "2025-11-28", title: "Updated profile", detail: "Added current role and location", kind: "profile" },
  ],
};

// --------------------------------------------------------------- session

/** Returns the signed-in member's portal data, or null when not signed in. */
export async function getPortalData(): Promise<PortalData | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  if (demoEnabled && token === DEMO_TOKEN) return DEMO_MEMBER;
  // TODO: when the members API exists, fetch the member with this token:
  // fetch(process.env.MEMBERS_ME_URL, { headers: { Authorization: `Bearer ${token}` } })
  return null;
}
