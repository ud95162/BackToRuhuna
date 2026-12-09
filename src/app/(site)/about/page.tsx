import type { Metadata } from "next";
import Image from "next/image";
import { about, brand } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhyRuhuna } from "@/components/sections/WhyRuhuna";
import { OurImpact } from "@/components/sections/OurImpact";
import { Community } from "@/components/sections/Community";
import { JoinUs } from "@/components/sections/JoinUs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    about.lead,
};

export default function AboutPage() {
  return (
    <>
      <section className="px-5 pt-28 pb-16 sm:px-[clamp(16px,4vw,48px)] sm:pt-36 sm:pb-[clamp(64px,9vw,112px)]">
        <Container>
          <SectionHeading
            eyebrow="About Us"
            title="A Community Built on Gratitude"
            lead={
              <>
                <b className="block text-maroon-700">{brand.motto}</b>
                <b className="mb-3 block text-ink">{brand.tagline}</b>
                {about.lead}
              </>
            }
          />
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="space-y-5 text-base leading-[26px] text-ink-muted sm:text-[18px] sm:leading-8">
                {about.intro.map((p) => (
                  <p key={p} className="m-0">{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-100 sm:rounded-2xl">
                <Image
                  src="/images/campus-canopy.jpg"
                  alt="Red roofs among the trees on the University of Ruhuna campus"
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface-100 px-5 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,112px)]">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {[
              { label: "Our Mission", text: about.mission },
              { label: "Our Vision", text: about.vision },
            ].map((b) => (
              <div key={b.label} className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-8">
                <Eyebrow>{b.label}</Eyebrow>
                <p className="m-0 mt-4 text-[18px] font-semibold leading-7 text-ink sm:text-[22px] sm:leading-8">{b.text}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-14 mb-6 text-[24px] font-black uppercase leading-tight tracking-[-0.01em] sm:text-[30px]">Our Values</h2>
          <ul className="m-0 grid list-none gap-x-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v) => (
              <li key={v.title} className="border-t border-line-strong py-4">
                <b className="block text-base leading-6 text-maroon-700 sm:text-[18px]">{v.title}</b>
                <span className="text-[14px] leading-[22px] text-ink-muted sm:text-[15px]">{v.text}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <WhyRuhuna />
      <OurImpact />
      <Community />
      <JoinUs />
    </>
  );
}
