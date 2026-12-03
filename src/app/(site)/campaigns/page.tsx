import type { Metadata } from "next";
import Link from "next/link";
import { CampaignCard } from "@/components/sections/CampaignCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCampaigns } from "@/lib/campaigns";

export const metadata: Metadata = {
  title: "Campaigns",
  description: "Support alumni-led campaigns that create opportunities for Faculty of Science students at the University of Ruhuna.",
};

export const revalidate = 60;

type Props = { searchParams: Promise<{ page?: string }> };

export default async function CampaignsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);
  const { campaigns, currentPage, lastPage } = await getCampaigns({ page, perPage: 9 });

  const pageLink = "inline-flex min-h-11 items-center rounded-md border-[1.5px] border-maroon-700 px-5 text-[13px] font-bold uppercase tracking-[0.12em] text-maroon-700 no-underline hover:bg-maroon-700 hover:text-white";

  return (
    <section className="px-5 pt-28 pb-16 sm:px-[clamp(16px,4vw,48px)] sm:pt-36 sm:pb-[clamp(64px,9vw,112px)]">
      <Container>
        <SectionHeading
          eyebrow="Campaigns"
          title="Make an Impact"
          lead="Together, we can create opportunities for the next generation of Ruhuna students."
        />
        {campaigns.length === 0 ? (
          <p className="text-ink-muted">No campaigns to show right now. Please check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {campaigns.map((c) => (
              <CampaignCard key={c.slug} c={c} />
            ))}
          </div>
        )}
        {lastPage > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex items-center justify-between gap-4">
            {currentPage > 1 ? (
              <Link href={`/campaigns?page=${currentPage - 1}`} className={pageLink}>← Previous</Link>
            ) : <span />}
            <span className="text-[13px] text-ink-muted">Page {currentPage} of {lastPage}</span>
            {currentPage < lastPage ? (
              <Link href={`/campaigns?page=${currentPage + 1}`} className={pageLink}>Next →</Link>
            ) : <span />}
          </nav>
        )}
      </Container>
    </section>
  );
}
