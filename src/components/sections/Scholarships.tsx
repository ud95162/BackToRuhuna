import Image from "next/image";
import { scholarships } from "@/lib/content";
// import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Scholarships() {
  return (
    <section className="bg-surface-100 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,128px)]">
      <Container>
        <div className="px-5 sm:px-0">
          <SectionHeading
            eyebrow="Scholarships"
            title="Supporting the Next Generation"
            lead="Named scholarships and bursaries funded by alumni, so that talent, not circumstance, decides who studies science at Ruhuna."
            // Hidden until the Scholarships pages exist.
            // action={<TextLink href="/scholarships">View all scholarships</TextLink>}
          />
        </div>
        <Reveal>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0">
            {scholarships.map((s) => (
              <article
                key={s.slug}
                className="group flex flex-[0_0_84%] snap-start flex-col overflow-hidden rounded-lg border border-line bg-white shadow-card transition-[transform,box-shadow] duration-[240ms] sm:flex-[0_0_46%] lg:flex-none lg:hover:-translate-y-1 lg:hover:shadow-lift"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-50">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 400px, 84vw"
                    className="object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-5 sm:gap-3 sm:p-6">
                  <span className="self-start rounded bg-gold-100 px-2 py-0.5 text-[11px] font-bold uppercase leading-[18px] tracking-[0.04em] text-gold-700 sm:text-[12px] sm:leading-5">
                    {s.focus}
                  </span>
                  <h3 className="m-0 text-[20px] font-extrabold leading-[26px] tracking-[-0.01em] sm:text-[22px] sm:leading-7">{s.title}</h3>
                  <p className="m-0 text-[14px] leading-[22px] text-ink-muted sm:text-[15px] sm:leading-6">{s.text}</p>
                  <div className="mt-auto flex items-baseline gap-2 border-y border-line py-2.5 sm:py-3">
                    <b className="text-[26px] font-black leading-[30px] text-maroon-700 sm:text-[32px] sm:leading-9">{s.supported}</b>
                    <span className="text-[12px] font-semibold text-ink-muted sm:text-[13px]">students supported</span>
                  </div>
                  {/* Hidden until the Scholarships pages exist.
                  <TextLink href={`/scholarships/${s.slug}`}>Learn More</TextLink> */}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
