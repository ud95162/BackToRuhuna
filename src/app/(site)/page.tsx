import { LaunchIntro } from "@/components/sections/LaunchIntro";
import { Hero } from "@/components/sections/Hero";
import { StatsBand } from "@/components/sections/StatsBand";
import { Campaigns } from "@/components/sections/Campaigns";
import { WhyRuhuna } from "@/components/sections/WhyRuhuna";
import { OurImpact } from "@/components/sections/OurImpact";
import { FundingProcess } from "@/components/sections/FundingProcess";
import { Community } from "@/components/sections/Community";
import { JoinUs } from "@/components/sections/JoinUs";

export default function HomePage() {
  return (
    <>
      <LaunchIntro />
      <Hero />
      <StatsBand />
      <Campaigns />
      <WhyRuhuna />
      <OurImpact />
      <FundingProcess />
      <Community />
      <JoinUs />
    </>
  );
}
