import Image from "next/image";
import Link from "next/link";
import type { Campaign } from "@/lib/content";
import { Button } from "@/components/ui/Button";

type Props = {
  c: Campaign;
  /** "home" asks for a contribution; "list" (programmes page) shows the figures and category. */
  variant?: "home" | "list";
};

export function CampaignCard({ c, variant = "home" }: Props) {
  const list = variant === "list";
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition-[transform,box-shadow] duration-[240ms] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-maroon-700 lg:hover:-translate-y-1 lg:hover:shadow-lift">
      <div className="relative aspect-[3/2] overflow-hidden bg-surface-100">
        <Image
          src={c.image}
          alt={c.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, 84vw"
          className="object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-[1.04]"
        />
        {c.category && (
          <span className="absolute top-3 left-3 rounded bg-maroon-700 px-2 py-0.5 text-[11px] font-bold uppercase leading-[18px] tracking-[0.04em] text-white sm:top-4 sm:left-4 sm:text-[12px] sm:leading-5">
            {c.category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5 sm:gap-3 sm:px-6 sm:pt-6 sm:pb-7">
        <h3 className="m-0 text-[20px] font-extrabold leading-[26px] tracking-[-0.01em] sm:text-[24px] sm:leading-[30px]">
          {/* Stretched link: its ::after covers the whole card, so a click anywhere opens the programme. */}
          <Link
            href={`/campaigns/${c.slug}`}
            className="text-ink no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {c.title}
          </Link>
        </h3>
        {list && c.tagline && <p className="m-0 text-[14px] font-bold leading-5 text-maroon-700">{c.tagline}</p>}
        <p className="m-0 text-[14px] leading-[22px] text-ink-muted sm:text-[15px] sm:leading-6">
          {(list && c.summary) || c.text}
        </p>
        <div className="mt-auto pt-1.5">
          {c.percent !== undefined && c.target && (
            <div
              role="progressbar"
              aria-valuenow={c.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${c.percent}% of ${c.target}`}
              className="mb-3 h-1.5 overflow-hidden rounded bg-surface-100"
            >
              <div className="h-full rounded border-r-[3px] border-gold-500 bg-maroon-700" style={{ width: `${Math.min(c.percent, 100)}%` }} />
            </div>
          )}
          <dl className="m-0 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[12px] leading-[18px] text-ink-muted">
            <div>
              <dt>Contributions</dt>
              <dd className="m-0 text-[18px] font-bold leading-7 text-ink">{c.contributed ?? "—"}</dd>
            </div>
            <div>
              <dt>Funds allocated</dt>
              <dd className="m-0 text-[18px] font-bold leading-7 text-ink">{c.approved ?? "—"}</dd>
            </div>
          </dl>
        </div>
        {/* Visual cue only: the card link above already covers it, so keep it out of the tab order. */}
        <Button
          href={`/campaigns/${c.slug}`}
          tone="maroon"
          arrow
          tabIndex={-1}
          aria-hidden="true"
          className="mt-1.5 w-full group-hover:bg-maroon-700 group-hover:text-white sm:mt-2 sm:w-auto sm:self-start"
        >
          {list ? "View Programme" : "Contribute Now"}
        </Button>
      </div>
    </article>
  );
}
