import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";
import { LoginForm } from "@/components/sections/LoginForm";
import { redirect } from "next/navigation";
import { getPortalData } from "@/lib/session";

export const metadata: Metadata = {
  title: "Members Portal",
  description: "Sign in to the Back to Ruhuna members area.",
  robots: { index: false },
};

const perks = [
  "Find and reconnect with your batch",
  "Keep your profile and contact details up to date",
  "Follow the campaigns you support",
];

type Props = { searchParams: Promise<{ next?: string }> };

/** Only allow same-site paths, so ?next= can't send people to another website. */
function safeNext(next?: string) {
  return next && /^\/(?![/\\])/.test(next) && !next.includes("\\") ? next : "/portal";
}

export default async function LoginPage({ searchParams }: Props) {
  const next = safeNext((await searchParams).next);
  if (await getPortalData()) redirect(next);
  return (
    <main id="main" className="grid min-h-dvh lg:grid-cols-[1.15fr_1fr]">
      {/* Brand panel: campus photo under the maroon overlay. */}
      <section
        aria-label="Back to Ruhuna members"
        className="on-dark relative flex min-h-[340px] flex-col overflow-hidden bg-maroon-900 px-5 py-7 text-white text-shadow-photo sm:px-10 lg:min-h-0 lg:p-14"
      >
        <Image
          src="/images/main-buildings-aerial.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(46,10,18,0.55)_0%,rgba(46,10,18,0.75)_45%,rgba(46,10,18,0.95)_100%),linear-gradient(90deg,rgba(46,10,18,0.6)_0%,rgba(46,10,18,0.1)_80%)]"
        />
        <Link href="/" className="relative flex items-center gap-3 text-white no-underline">
          <LogoMark />
          <span className="text-[18px] font-extrabold sm:text-[21px]">Back to Ruhuna</span>
        </Link>

        <div className="relative mt-auto max-w-[540px] pt-14">
          <p className="m-0 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-500 sm:text-[13px] sm:tracking-[0.24em]">
            <span aria-hidden="true" className="h-px w-6 bg-gold-500 sm:w-8" />
            Members Portal
          </p>
          <h1 className="mt-4 mb-0 text-[34px] font-black uppercase leading-[1.05] tracking-[-0.02em] sm:text-[clamp(40px,4.4vw,60px)]">
            Welcome back.
            <span className="block text-gold-100/80">Your Ruhuna family is here.</span>
          </h1>
          <ul className="m-0 mt-7 hidden list-none space-y-3 p-0 sm:block">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[15px] font-semibold leading-6 sm:text-base">
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full border border-gold-500 text-[12px] text-gold-500">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative m-0 mt-10 hidden text-[13px] text-on-maroon-muted lg:block">
          Faculty of Science · University of Ruhuna
        </p>
      </section>

      {/* Form panel */}
      <section className="flex items-center justify-center bg-surface-50 px-5 py-12 sm:px-10 lg:py-14">
        <div className="w-full max-w-[420px]">
          <h2 className="m-0 text-[28px] font-black uppercase leading-tight tracking-[-0.01em] sm:text-[32px]">Good to see you</h2>
          <p className="m-0 mt-2 mb-8 text-[15px] leading-6 text-ink-muted">Sign in with the email you registered with.</p>
          <LoginForm next={next} />
          <p className="m-0 mt-8 border-t border-line pt-6 text-[14px] text-ink-muted">
            Not a member yet, or need a hand?{" "}
            <Link href="/contact" className="font-bold text-maroon-700 underline-offset-4 hover:underline">Contact us</Link>
          </p>
          <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-[12px] font-bold uppercase tracking-[0.14em] text-ink-muted no-underline hover:text-maroon-700">
            ← Back to the website
          </Link>
        </div>
      </section>
    </main>
  );
}
