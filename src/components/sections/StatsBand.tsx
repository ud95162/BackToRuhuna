import { headlineStats } from "@/lib/content";
import { getMembers } from "@/lib/members";
import { StatFigure } from "@/components/ui/StatFigure";

/** One row of four on desktop, 2 x 2 on phones. */
export async function StatsBand() {
  // Counted from the directory, so it stays right as members are added.
  const members = (await getMembers()).length;
  const stats = headlineStats.map((s) => (s.label === "Registered Members" ? { ...s, value: members } : s));
  return (
    <section aria-label="Back to Ruhuna in numbers" className="border-b border-line bg-white sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(48px,6vw,80px)]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col items-center gap-2 px-3 py-7 text-center sm:gap-3 sm:py-4 ${i % 2 ? "border-l border-line" : ""} ${
              i > 1 ? "border-t border-line lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
          >
            <StatFigure
              stat={stat}
              className="block whitespace-nowrap pr-[0.08em] text-[40px] font-black italic leading-none tracking-[-0.05em] tabular-nums text-gradient-stat sm:text-[clamp(44px,4.6vw,64px)]"
            />
            <span className="text-[10px] font-semibold uppercase leading-[14px] tracking-[0.18em] text-ink-muted sm:text-[12px] sm:leading-4 sm:tracking-[0.2em]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
      <p className="m-0 flex items-center justify-center gap-3 border-t border-line px-3 pt-[18px] pb-[22px] text-[10px] font-semibold uppercase leading-[14px] tracking-[0.24em] text-ink-muted sm:mt-[clamp(20px,3vw,32px)] sm:gap-4 sm:border-0 sm:p-0 sm:text-[12px] sm:leading-4 sm:tracking-[0.3em]">
        <span aria-hidden="true" className="h-px w-6 bg-gold-500 sm:w-10" />
        <span>
          And growing <b className="font-extrabold text-maroon-700">every day</b>
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-gold-500 sm:w-10" />
      </p>
    </section>
  );
}
