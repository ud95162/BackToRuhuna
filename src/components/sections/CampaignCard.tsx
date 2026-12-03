import Image from "next/image";
// import Link from "next/link";
import type { Campaign } from "@/lib/content";
// import { Button } from "@/components/ui/Button";

export const badge: Record<Campaign["status"], { label: string; className: string }> = {
  active: { label: "Active", className: "bg-maroon-700 text-white" },
  ending: { label: "Ending soon", className: "bg-gold-100 text-gold-700" },
  funded: { label: "✓ Fully funded", className: "bg-success-soft text-success" },
  closed: { label: "Closed", className: "bg-surface-100 text-ink-muted" },
};

export function CampaignCard({ c }: { c: Campaign }) {
  const b = badge[c.status];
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
        <span className={`absolute top-3 left-3 rounded px-2 py-0.5 text-[11px] font-bold uppercase leading-[18px] tracking-[0.04em] sm:top-4 sm:left-4 sm:text-[12px] sm:leading-5 ${b.className}`}>
          {b.label}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-5 sm:gap-3 sm:px-6 sm:pt-6 sm:pb-7">
        <h3 className="m-0 text-[20px] font-extrabold leading-[26px] tracking-[-0.01em] sm:text-[24px] sm:leading-[30px]">
          {c.title}
          {/* CLIENT PREVIEW: hidden until the page is approved. Uncomment to restore.
              Stretched link: its ::after covers the whole card, so a click anywhere opens the campaign.
          <Link
            href={`/campaigns/${c.slug}`}
            className="text-ink no-underline after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {c.title}
          </Link> */}
        </h3>
        <p className="m-0 text-[14px] leading-[22px] text-ink-muted sm:text-[15px] sm:leading-6">{c.text}</p>
        <div className="mt-auto pt-1.5">
          <div
            role="progressbar"
            aria-valuenow={c.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${c.percent}% funded`}
            className="h-1.5 overflow-hidden rounded bg-surface-100"
          >
            <div
              className={`h-full rounded border-r-[3px] border-gold-500 ${c.status === "funded" ? "bg-success" : "bg-maroon-700"}`}
              style={{ width: `${Math.min(c.percent, 100)}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between gap-3 text-[12px] leading-[18px] text-ink-muted sm:mt-3 sm:text-[13px] sm:leading-5">
            <span>
              <b className="text-[18px] text-ink sm:text-[22px]">{c.raised}</b> raised of {c.target}
            </span>
            <b className="text-maroon-700">{c.percent}%</b>
          </div>
        </div>
        {/* CLIENT PREVIEW: hidden until the page is approved. Uncomment to restore.
            Visual cue only: the card link above already covers it, so keep it out of the tab order.
        <Button
          href={`/campaigns/${c.slug}`}
          tone="maroon"
          arrow
          tabIndex={-1}
          aria-hidden="true"
          className="mt-1.5 w-full group-hover:bg-maroon-700 group-hover:text-white sm:mt-2 sm:w-auto sm:self-start"
        >
          Support Campaign
        </Button> */}
      </div>
    </article>
  );
}
