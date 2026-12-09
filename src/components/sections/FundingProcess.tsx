import type { ReactNode } from "react";
import { fundingSteps } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

// The icons from the client's diagram.
const icons: Record<(typeof fundingSteps)[number]["icon"], ReactNode> = {
  contribute: (
    <>
      <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
      <path d="m2 15 6 6" />
      <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
    </>
  ),
  approve: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  report: (
    <>
      <path d="m22 3-8.65 8.65a.5.5 0 0 1-.7 0L9.35 8.35a.5.5 0 0 0-.7 0L2 15" />
      <path d="M12 16v5M16 14v7M20 10v11M4 18v3M8 14v7" />
    </>
  ),
};

/** Contribute → approve → report: stacked with down arrows on phones, in a row on desktop. */
export function FundingProcess() {
  return (
    <section className="bg-surface-100 px-5 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,128px)]">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="From Contributions to Meaningful Impact"
          lead="Back to Ruhuna ensures that every contribution is managed responsibly through a transparent and committee-led funding process."
        />
        <Reveal>
          <ol className="m-0 flex list-none flex-col items-stretch p-0 lg:flex-row">
            {fundingSteps.map((step, i) => (
              <li key={step.title} className="flex flex-col items-center lg:flex-1 lg:flex-row lg:items-stretch">
                {i > 0 && (
                  <span aria-hidden="true" className="self-center py-3 text-[24px] leading-6 text-gold-700 lg:px-3 lg:py-0">
                    <span className="lg:hidden">↓</span>
                    <span className="hidden lg:inline">→</span>
                  </span>
                )}
                <div className="flex w-full flex-1 flex-col items-center rounded-lg border border-line bg-white p-6 text-center shadow-card sm:p-8">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-maroon-700">
                    {icons[step.icon]}
                  </svg>
                  <h3 className="mt-5 mb-2 text-[20px] font-extrabold leading-[26px] sm:text-[22px] sm:leading-7">
                    {String(i + 1).padStart(2, "0")}. {step.title}
                  </h3>
                  <p className="m-0 text-[14px] leading-[22px] text-ink-muted sm:text-[15px] sm:leading-6">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
