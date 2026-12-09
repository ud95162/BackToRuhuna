import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink } from "@/components/ui/Button";
import { getPortalData, type PortalData } from "@/lib/session";

export const metadata: Metadata = {
  title: "Members Portal",
  robots: { index: false },
};

const lkr = (n: number) => `LKR ${n.toLocaleString("en-US")}`;
const date = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(iso).toLocaleDateString("en-GB", { ...opts, timeZone: "Asia/Colombo" });
const initials = (name: string) => name.split(/\s+/).slice(0, 2).map((n) => n[0]).join("").toUpperCase();
const yearsSince = (iso: string) => Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / (365.25 * 86_400_000)));

function Card({ title, action, children, className = "" }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-line bg-white p-5 shadow-card sm:p-6 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="m-0 text-[15px] font-black uppercase tracking-[0.06em] text-ink sm:text-[16px]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-t border-line py-2.5 text-[14px] first:border-t-0">
      <dt className="text-ink-muted">{label}</dt>
      <dd className="m-0 text-right font-bold text-ink">{children}</dd>
    </div>
  );
}

const activityIcon: Record<PortalData["activity"][number]["kind"], string> = {
  donation: "♥",
  membership: "✓",
  campaign: "⚑",
  event: "◷",
  profile: "✎",
};

export default async function PortalPage() {
  const data = await getPortalData();
  if (!data) redirect("/login?next=/portal");
  const { member, membership, stats, donations, campaigns, events, announcements, activity } = data;
  const years = yearsSince(member.memberSince);
  const feeDue = membership.fee.status === "pending";

  const tiles = [
    { value: lkr(stats.totalContributed), label: "Total contributed" },
    { value: `${years} ${years === 1 ? "year" : "years"}`, label: "Member for" },
    { value: String(stats.campaignsSupported), label: "Programmes supported" },
    { value: `${stats.networkMembers.toLocaleString("en-US")}+`, label: "Members in the network" },
  ];

  return (
    <div className="pt-[68px] pb-16 sm:pb-24 lg:pt-[88px]">
      {/* Welcome banner */}
      <section className="on-dark relative overflow-hidden bg-maroon-900 px-5 pt-10 pb-14 text-white text-shadow-photo sm:px-[clamp(16px,4vw,48px)] sm:pt-14 sm:pb-16">
        <Image src="/images/science-gate.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[center_45%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(46,10,18,0.95)_0%,rgba(46,10,18,0.8)_50%,rgba(46,10,18,0.45)_100%)]" />
        <Container className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow dark>Members Portal</Eyebrow>
            <h1 className="mt-3 mb-2 text-[34px] font-black uppercase leading-[1.05] tracking-[-0.02em] sm:text-[clamp(40px,4.6vw,60px)]">
              Welcome back, {member.firstName}
            </h1>
            <p className="m-0 max-w-[560px] text-base font-semibold leading-[26px] text-on-maroon-muted sm:text-[18px] sm:leading-7">
              Thank you for being part of Back to Ruhuna and for giving back to the Faculty of Science.
            </p>
          </div>
          <form action="/api/auth/logout" method="post">
            <button
              type="submit"
              className="inline-flex min-h-12 cursor-pointer items-center rounded-md border-[1.5px] border-white bg-transparent px-6 text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-maroon-700 hover:[text-shadow:none]"
            >
              Sign out
            </button>
          </form>
        </Container>
      </section>

      <div className="px-5 sm:px-[clamp(16px,4vw,48px)]">
        <Container className="-mt-6 relative space-y-6 sm:space-y-8">
          {/* Profile, membership, annual fee */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card title="My Profile">
              <div className="flex gap-4">
                <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-full bg-maroon-700 text-[22px] font-black text-white">
                  {initials(member.name)}
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-[18px] font-extrabold leading-6">{member.name}</p>
                  <p className="m-0 text-[13px] font-bold text-gold-700">{member.department} · Class of {member.batch}</p>
                  <p className="m-0 mt-1 text-[14px] leading-[21px] text-ink-muted">{member.role}</p>
                  <p className="m-0 text-[13px] text-ink-subtle">{member.location}</p>
                </div>
              </div>
              <dl className="m-0 mt-4">
                <Row label="Degree">{member.degree}</Row>
                <Row label="Member ID"><span className="font-mono tracking-tight">{member.memberId}</span></Row>
              </dl>
            </Card>

            <Card title="Membership">
              <p
                className={`m-0 mb-3 inline-flex items-center gap-2 rounded px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em] ${
                  membership.status === "active" ? "bg-success-soft text-success" : "bg-gold-100 text-gold-700"
                }`}
              >
                <span aria-hidden="true">{membership.status === "active" ? "✓" : "!"}</span>
                {membership.status === "active" ? "Active member" : "Membership lapsed"}
              </p>
              <dl className="m-0">
                <Row label="Member since">{date(member.memberSince)}</Row>
                <Row label="Years active">{years}</Row>
              </dl>
            </Card>

            <Card
              title="Annual Fee"
              action={
                feeDue && (
                  <span className="rounded bg-maroon-100 px-2 py-0.5 text-[12px] font-bold text-maroon-700">
                    Due {date(membership.fee.dueDate)}
                  </span>
                )
              }
            >
              <dl className="m-0">
                <Row label={`Fee for ${membership.fee.period}`}>{lkr(membership.fee.amount)}</Row>
                <Row label="Status">
                  <span className={feeDue ? "text-gold-700" : "text-success"}>{feeDue ? "Payment pending" : "Paid"}</span>
                </Row>
              </dl>
              {feeDue && (
                <p className="m-0 mt-3 rounded-md bg-surface-100 px-4 py-3 text-[13px] leading-5 text-ink-muted">
                  Online payment is coming soon. To pay now by bank transfer,{" "}
                  <Link href="/contact" className="font-bold text-maroon-700">contact us</Link> for the account details.
                </p>
              )}
            </Card>
          </div>

          {/* Stat tiles */}
          <ul className="grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4">
            {tiles.map((t) => (
              <li key={t.label} className="rounded-lg border border-maroon-800 bg-maroon-900 px-5 py-4 text-white sm:py-5">
                <span className="block text-[22px] font-black leading-tight tracking-[-0.02em] tabular-nums sm:text-[28px]">{t.value}</span>
                <span className="text-[13px] text-on-maroon-muted">{t.label}</span>
              </li>
            ))}
          </ul>

          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr_1fr]">
            {/* Left column */}
            <div className="space-y-6">
              <Card title="Find Members">
                <p className="m-0 mb-4 text-[14px] leading-[22px] text-ink-muted">
                  Search the directory by name, batch, department or location, and reconnect with your classmates.
                </p>
                <TextLink href="/members">Open the directory</TextLink>
              </Card>
              <Card title="Announcements">
                <ul className="m-0 list-none space-y-4 p-0">
                  {announcements.map((a) => (
                    <li key={a.title}>
                      <p className="m-0 text-[12px] font-bold uppercase tracking-[0.1em] text-gold-700">{date(a.date)}</p>
                      <p className="m-0 mt-1 text-[15px] font-extrabold leading-6">{a.title}</p>
                      <p className="m-0 mt-1 text-[14px] leading-[22px] text-ink-muted">{a.text}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Middle column */}
            <div className="space-y-6">
              <Card title="My Donations">
                <dl className="m-0 grid grid-cols-2 gap-4 rounded-md bg-surface-100 p-4">
                  <div>
                    <dt className="text-[13px] text-ink-muted">Total donated</dt>
                    <dd className="m-0 text-[20px] font-black tabular-nums">{lkr(donations.total)}</dd>
                  </div>
                  <div className="border-l border-line-strong pl-4">
                    <dt className="text-[13px] text-ink-muted">Donated in {donations.yearLabel}</dt>
                    <dd className="m-0 text-[20px] font-black tabular-nums">{lkr(donations.thisYear)}</dd>
                  </div>
                </dl>
              </Card>

              <Card title="Programmes I Support" action={<TextLink href="/campaigns" className="min-h-0 text-[11px] sm:text-[12px]">All programmes</TextLink>}>
                <ul className="m-0 list-none space-y-4 p-0">
                  {campaigns.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/campaigns/${c.slug}`} className="block text-ink no-underline hover:text-maroon-700">
                        <span className="flex items-baseline justify-between gap-3 text-[15px] font-bold">
                          {c.title}
                          <span className="text-[13px] text-maroon-700">{c.percent}%</span>
                        </span>
                        <span
                          role="progressbar"
                          aria-valuenow={c.percent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${c.title}: ${c.percent}% funded`}
                          className="mt-2 block h-1.5 overflow-hidden rounded bg-surface-100"
                        >
                          <span
                            className={`block h-full rounded ${c.percent >= 100 ? "bg-success" : "bg-maroon-700"}`}
                            style={{ width: `${Math.min(c.percent, 100)}%` }}
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card title="Upcoming Events">
                <ul className="m-0 list-none space-y-3 p-0">
                  {events.map((e) => (
                    <li key={e.title} className="flex items-center gap-4">
                      <span className="flex w-14 shrink-0 flex-col items-center rounded-md border border-line bg-surface-50 py-1.5 leading-tight">
                        <span className="text-[11px] font-bold uppercase text-gold-700">{date(e.date, { month: "short" })}</span>
                        <span className="text-[22px] font-black text-maroon-700">{date(e.date, { day: "2-digit" })}</span>
                      </span>
                      <span>
                        <b className="block text-[15px] leading-[22px]">{e.title}</b>
                        <span className="text-[13px] text-ink-muted">{e.place}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Right column */}
            <Card title="Recent Activity">
              <ol className="m-0 list-none border-l border-line-strong p-0 pl-5">
                {activity.map((a) => (
                  <li key={a.date + a.title} className="relative pb-5 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 -left-[34px] grid size-7 place-items-center rounded-full border border-gold-500 bg-white text-[13px] text-maroon-700"
                    >
                      {activityIcon[a.kind]}
                    </span>
                    <p className="m-0 flex items-baseline justify-between gap-3">
                      <b className="text-[14px] leading-[21px]">{a.title}</b>
                      <span className="shrink-0 text-[12px] text-ink-subtle">{date(a.date)}</span>
                    </p>
                    <p className="m-0 text-[13px] leading-5 text-ink-muted">{a.detail}</p>
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        </Container>
      </div>
    </div>
  );
}
