import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getCampaignBySlug, getCampaignSlugs } from "@/lib/campaigns";
import type { Project } from "@/lib/content";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCampaignSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCampaignBySlug(slug);
  if (!c) return { title: "Programme not found" };
  return {
    title: c.title,
    description: c.text,
    openGraph: { title: c.title, description: c.text, images: [c.image] },
  };
}

function ProjectCard({ p }: { p: Project }) {
  const facts = [
    ["Project owner", p.owner],
    ["Approval date", p.approvedOn],
    ["Approved funding", p.approved],
    ["Funds disbursed", p.disbursed],
    ["Fund utilization", p.utilised],
  ];
  return (
    <li className="rounded-lg border border-line bg-white p-6 shadow-card">
      <span className="rounded bg-gold-100 px-2 py-0.5 text-[11px] font-bold uppercase text-gold-700">{p.status}</span>
      <h3 className="mt-3 mb-2 text-[20px] font-extrabold leading-[26px]">{p.name}</h3>
      <p className="m-0 text-[15px] leading-6 text-ink-muted">{p.description}</p>
      <dl className="m-0 mt-4 border-t border-line pt-3 text-[14px] leading-6">
        {facts.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4">
            <dt className="text-ink-muted">{term}</dt>
            <dd className="m-0 text-right font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      {p.outcomes && <p className="m-0 mt-3 text-[15px] leading-6 text-ink-muted">{p.outcomes}</p>}
      {p.documents?.map((d) => (
        <a key={d.href} href={d.href} className="mt-2 block text-[14px] font-bold text-maroon-700">
          {d.label}
        </a>
      ))}
    </li>
  );
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const c = await getCampaignBySlug(slug);
  if (!c) notFound();

  // No online payments yet: contribution enquiries go to Contact.
  const contributeUrl = c.donateUrl ?? "/contact";
  const finances = [
    ["Total contributions", c.contributed],
    ["Total funding approved", c.approved],
    ["Total funds disbursed", c.disbursed],
    ["Available fund balance", c.balance],
    ["Projects supported", c.projectsSupported?.toLocaleString("en-US")],
  ];

  return (
    <article className="px-5 pt-24 pb-10 sm:px-[clamp(16px,4vw,48px)] sm:pt-32 sm:pb-[clamp(48px,7vw,96px)]">
      <Container>
        <TextLink href="/campaigns" className="mb-6 [&>span]:hidden">← Our Programmes</TextLink>

        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-surface-100">
          <Image src={c.image} alt={c.imageAlt} fill priority sizes="(min-width: 1240px) 1240px, 100vw" className="object-cover" />
          {c.category && (
            <span className="absolute top-4 left-4 rounded bg-maroon-700 px-2 py-0.5 text-[12px] font-bold uppercase leading-5 tracking-[0.04em] text-white">
              {c.category}
            </span>
          )}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          <div>
            <h1 className="m-0 mb-3 text-[32px] font-black uppercase leading-[1.1] tracking-[-0.02em] sm:text-[clamp(36px,4vw,52px)]">
              {c.heading ?? c.title}
            </h1>
            {c.tagline && <p className="m-0 mb-5 text-[18px] font-bold leading-7 text-maroon-700 sm:text-[22px]">{c.tagline}</p>}
            <div className="space-y-4 text-base leading-7 text-ink-muted sm:text-[18px] sm:leading-8">
              {(c.description ?? [c.text]).map((p, i) => (
                <p key={i} className="m-0">{p}</p>
              ))}
            </div>
            {c.cta && (
              <Button href={contributeUrl} tone="maroon" arrow className="mt-8 w-full sm:w-auto">
                {c.cta}
              </Button>
            )}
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
            <h2 className="m-0 mb-4 text-[18px] font-black uppercase leading-6">Programme Financial Overview</h2>
            <dl className="m-0">
              {finances.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-t border-line py-3 text-[14px]">
                  <dt className="text-ink-muted">{term}</dt>
                  <dd className="m-0 font-bold">{value ?? "—"}</dd>
                </div>
              ))}
            </dl>
            <Button href={contributeUrl} tone="maroon" arrow className="mt-4 w-full">
              Contribute Now
            </Button>
          </aside>
        </div>

        <section aria-labelledby="transparency" className="mt-14 border-t border-line pt-10 sm:mt-20">
          <Eyebrow>Transparency</Eyebrow>
          <h2 id="transparency" className="mt-2 mb-4 text-[24px] font-black uppercase leading-tight sm:text-[32px]">
            Your Contribution. Our Collective Responsibility.
          </h2>
          <p className="m-0 max-w-[820px] text-base leading-7 text-ink-muted">
            All contributions received under this programme are managed through the Back to Ruhuna platform. Individual
            projects are evaluated and approved by the Back to Ruhuna Committee, with funding allocated to the respective
            project owners. Details of approved projects, funding allocations, disbursements, project progress and outcomes
            will be published to ensure transparency and accountability to our alumni community.
          </p>
          {c.projects?.length ? (
            <ul className="m-0 mt-8 grid list-none gap-6 p-0 md:grid-cols-2">
              {c.projects.map((p) => (
                <ProjectCard key={p.name} p={p} />
              ))}
            </ul>
          ) : (
            <p className="m-0 mt-8 rounded-lg border border-dashed border-line-strong p-6 text-center text-ink-muted">
              No approved projects yet. They will be published here once the Committee approves them.
            </p>
          )}
        </section>
      </Container>
    </article>
  );
}
