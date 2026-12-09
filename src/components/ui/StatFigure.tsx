import type { Stat } from "@/lib/content";
import { CountUp } from "./CountUp";

const finalText = (s: Stat & { value: number }) =>
  `${s.prefix ? `${s.prefix} ` : ""}${s.decimals ? s.value.toFixed(s.decimals) : s.value.toLocaleString("en-US")}${s.suffix ?? ""}`;

/** A counting figure whose final value is always available to screen readers. */
export function StatFigure({ stat, className = "" }: { stat: Stat; className?: string }) {
  const { value } = stat;
  if (value === null) {
    return (
      <span className={className}>
        <span className="sr-only">Not yet available</span>
        <span aria-hidden="true">—</span>
      </span>
    );
  }
  return (
    <span className={className}>
      <span className="sr-only">{finalText({ ...stat, value })}</span>
      {stat.prefix && <span className="mr-1.5 text-[0.42em] not-italic tracking-[0.02em]">{stat.prefix}</span>}
      <CountUp value={value} decimals={stat.decimals} />
      {stat.suffix}
    </span>
  );
}
