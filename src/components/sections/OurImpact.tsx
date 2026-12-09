import { impactStats, timeline } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatFigure } from "@/components/ui/StatFigure";

export function OurImpact() {
  return (
    <section className="on-dark bg-maroon-900 px-5 py-16 text-white sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,120px)]">
      <Container>
        <SectionHeading
          dark
          eyebrow="Our Impact"
          title="Together, We Make a Difference"
          lead="Every contribution matters. Through our collective efforts, we aim to support meaningful university initiatives, empower students, encourage research and create positive social impact. Our progress and achievements will be shared transparently through this platform, enabling every alumnus to see the difference we make together."
        />
        <div className="grid grid-cols-2 gap-x-4 border-t border-maroon-800 sm:grid-cols-[repeat(auto-fit,minmax(190px,1fr))] sm:border-b">
          {impactStats.map((s) => (
            <div key={s.label} className="border-b border-maroon-800 py-5 sm:border-b-0 sm:py-8 sm:pr-6">
              <StatFigure
                stat={s}
                className="block text-[34px] font-black leading-[1.05] tracking-[-0.04em] tabular-nums sm:text-[clamp(40px,4vw,56px)]"
              />
              <span className="mt-1.5 block text-[13px] font-bold leading-[18px] text-on-maroon-muted sm:mt-2.5 sm:text-[15px] sm:leading-6">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <h3 className="mt-10 mb-0 text-[22px] font-black uppercase leading-tight sm:mt-14 sm:text-[28px]">Our Journey</h3>
        {/* Vertical on phones, horizontal from tablet up. */}
        <ol className="mt-6 list-none border-l border-maroon-700 p-0 pl-5 sm:grid sm:grid-cols-2 sm:gap-10 sm:border-t sm:border-l-0 sm:pl-0">
          {timeline.map((m) => (
            <li key={m.title} className="relative pb-[22px] sm:pt-7 sm:pb-0">
              <span aria-hidden="true" className="absolute top-[7px] -left-[26px] size-[11px] rounded-full bg-gold-500 sm:-top-1.5 sm:left-0" />
              <b className="block text-[18px] leading-6 text-gold-500 sm:text-[22px] sm:leading-7">{m.date}</b>
              {m.upcoming && (
                <span className="mt-1 inline-block rounded border border-gold-500 px-2 text-[11px] font-bold uppercase leading-[18px] tracking-[0.08em] text-gold-500">
                  Upcoming
                </span>
              )}
              <b className="mt-2 block text-base leading-6 text-white">{m.title}</b>
              <span className="text-[14px] leading-[21px] text-on-maroon-muted sm:leading-[22px]">{m.text}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
