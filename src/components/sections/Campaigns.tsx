import { CampaignCard } from "@/components/sections/CampaignCard";
import { getFeaturedCampaigns } from "@/lib/campaigns";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export async function Campaigns() {
  const campaigns = await getFeaturedCampaigns(3);
  if (campaigns.length === 0) return null;
  return (
    <section id="campaigns" className="scroll-mt-20 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,128px)]">
      <Container>
        <div className="px-5 sm:px-0">
          <SectionHeading
            eyebrow="Make an Impact"
            title="Our Fundraising Programmes"
            lead="Through collective contributions from Ruhuna Science alumni across the world, we support meaningful university initiatives and create opportunities for future generations. Choose a programme close to your heart and become part of our journey of giving back."
            action={<TextLink href="/campaigns">View our programmes</TextLink>}
          />
        </div>
        {/* Swipe rail on phones and tablets (next card peeks), three-column grid on desktop. */}
        <Reveal>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0">
            {campaigns.map((c) => (
              <div key={c.slug} className="flex-[0_0_84%] snap-start sm:flex-[0_0_46%] lg:flex-none">
                <CampaignCard c={c} />
              </div>
            ))}
          </div>
        </Reveal>
        <div className="flex items-center justify-between px-5 pt-5 lg:hidden">
          <span className="text-[12px] text-ink-muted">Swipe to see more</span>
          <TextLink href="/campaigns">View all</TextLink>
        </div>
      </Container>
    </section>
  );
}
