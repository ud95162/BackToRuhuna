import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { badge } from "@/components/sections/CampaignCard";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getCampaignBySlug, getCampaignSlugs } from "@/lib/campaigns";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCampaignSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCampaignBySlug(slug);
  if (!c) return { title: "Campaign not found" };
  return {
    title: c.title,
    description: c.text,
    openGraph: { title: c.title, description: c.text, images: [c.image] },
  };
}

export default async function CampaignPage({ params }: Props) {
  const { slug } = await params;
  const c = await getCampaignBySlug(slug);
  if (!c) notFound();

  const b = badge[c.status];
  const open = c.status === "active" || c.status === "ending";
  const paragraphs = (c.description ?? c.text).split(/\n{2,}/).filter(Boolean);

  return (
    <article className="px-5 pt-24 pb-10 sm:px-[clamp(16px,4vw,48px)] sm:pt-32 sm:pb-[clamp(48px,7vw,96px)]">
      <Container>
        <TextLink href="/campaigns" className="mb-6 [&>span]:hidden">← All campaigns</TextLink>

        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-surface-100">
          <Image src={c.image} alt={c.imageAlt} fill priority sizes="(min-width: 1240px) 1240px, 100vw" className="object-cover" />
          <span className={`absolute top-4 left-4 rounded px-2 py-0.5 text-[12px] font-bold uppercase leading-5 tracking-[0.04em] ${b.className}`}>
            {b.label}
          </span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          <div>
            <h1 className="m-0 mb-5 text-[32px] font-black uppercase leading-[1.1] tracking-[-0.02em] sm:text-[clamp(36px,4vw,52px)]">{c.title}</h1>
            <div className="space-y-4 text-base leading-7 text-ink-muted sm:text-[18px] sm:leading-8">
              {paragraphs.map((p, i) => (
                <p key={i} className="m-0">{p}</p>
              ))}
            </div>
            {c.gallery.length > 0 && (
              <div className="mt-10 grid grid-cols-2 gap-3">
                {c.gallery.map((g) => (
                  <div key={g.src} className="relative aspect-[3/2] overflow-hidden rounded-md bg-surface-100">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <aside className="h-fit rounded-lg border border-line bg-white p-6 shadow-card lg:sticky lg:top-24">
            <div className="text-[28px] font-black text-ink">{c.raised}</div>
            <div className="mb-4 text-[14px] text-ink-muted">raised of {c.target} goal</div>
            <div
              role="progressbar"
              aria-valuenow={c.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${c.percent}% funded`}
              className="h-2 overflow-hidden rounded bg-surface-100"
            >
              <div
                className={`h-full rounded border-r-[3px] border-gold-500 ${c.status === "funded" ? "bg-success" : "bg-maroon-700"}`}
                style={{ width: `${Math.min(c.percent, 100)}%` }}
              />
            </div>
            <dl className="m-0 mt-4 flex justify-between gap-4 text-[13px] text-ink-muted">
              <div><dt className="sr-only">Funded</dt><dd className="m-0 font-bold text-maroon-700">{c.percent}% funded</dd></div>
              {c.donorCount !== undefined && <div><dt className="sr-only">Donors</dt><dd className="m-0">{c.donorCount.toLocaleString("en-US")} donors</dd></div>}
              {c.daysLeft !== undefined && open && <div><dt className="sr-only">Time left</dt><dd className="m-0">{c.daysLeft} days left</dd></div>}
            </dl>
            {open ? (
              <Button href={c.donateUrl ?? "/contact"} tone="maroon" arrow className="mt-6 w-full">
                Donate now
              </Button>
            ) : (
              <p className="m-0 mt-6 text-[14px] text-ink-muted">
                {c.status === "funded" ? "This campaign is fully funded. Thank you to every donor." : "This campaign has closed."}
              </p>
            )}
          </aside>
        </div>
      </Container>
    </article>
  );
}
