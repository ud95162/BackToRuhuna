import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";
import { NewsletterForm } from "./NewsletterForm";

const explore = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Contact", href: "/contact" },
];
const involved = [
  { label: "Support a Campaign", href: "/campaigns" },
  { label: "Members Portal", href: "/portal" },
];

// CLIENT PREVIEW: only Home links for now; the other items show as plain text.
// Render every item through <Link> again to restore the links.
function FooterLink({ label, href }: { label: string; href: string }) {
  if (href !== "/") return <span className={`${linkCls} cursor-default hover:text-on-maroon-muted`}>{label}</span>;
  return (
    <Link href={href} className={linkCls}>
      {label}
    </Link>
  );
}

// TODO: replace with the real social profile URLs.
const social = [
  { label: "Facebook", href: "#", path: "M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z" },
  { label: "LinkedIn", href: "#", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" },
  { label: "YouTube", href: "#", path: "M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zM10 9l5 3-5 3z" },
  { label: "Instagram", href: "#", path: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" },
];

const linkCls = "block py-1.5 text-on-maroon-muted no-underline hover:text-gold-500 sm:py-1";
const headCls = "m-0 mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white sm:mb-4 sm:text-[13px] sm:leading-4 sm:tracking-[0.14em]";

export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-maroon-800 bg-maroon-900 px-5 pt-12 pb-6 text-[14px] leading-[22px] text-on-maroon-muted sm:px-[clamp(16px,4vw,48px)] sm:pt-16 sm:text-[15px] sm:leading-6">
      <div className="mx-auto max-w-[1240px]">
        <NewsletterForm />

        <div className="grid grid-cols-2 gap-x-4 gap-y-6 border-b border-maroon-800 pb-8 sm:gap-12 sm:pb-12 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 text-white no-underline sm:gap-3">
              <LogoMark />
              <span className="text-[18px] font-extrabold sm:text-[21px] sm:font-semibold">Back to Ruhuna</span>
            </Link>
            <p className="my-3.5 max-w-[360px] sm:my-5">The alumni and community initiative of the Faculty of Science, University of Ruhuna.</p>
            <div className="flex gap-2">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-maroon-700 text-on-maroon-muted hover:border-gold-500 hover:text-gold-500"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Explore">
            <h3 className={headCls}>Explore</h3>
            {explore.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </nav>
          <nav aria-label="Get involved">
            <h3 className={headCls}>Get Involved</h3>
            {involved.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </nav>
          <div className="col-span-2 lg:col-span-1">
            <h3 className={headCls}>Faculty of Science</h3>
            <p className="m-0">
              University of Ruhuna
              <br className="hidden lg:block" /> Wellamadama, Matara
              <br className="hidden lg:block" /> Sri Lanka
            </p>
          </div>
        </div>

        <div className="grid gap-1.5 pt-5 text-[12px] leading-5 sm:flex sm:flex-wrap sm:justify-between sm:gap-4 sm:pt-6 sm:text-[13px]">
          <span>© {new Date().getFullYear()} Back to Ruhuna, Faculty of Science, University of Ruhuna.</span>
          {/* Hidden until the Privacy and Terms pages exist.
          <span>
            <Link href="/privacy" className="text-on-maroon-muted hover:text-gold-500">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="text-on-maroon-muted hover:text-gold-500">
              Terms
            </Link>
          </span> */}
          <span>
            Designed and developed by{" "}
            <a href="https://codexium.dev" target="_blank" rel="noopener" className="font-bold text-gold-500">
              Codexium
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
