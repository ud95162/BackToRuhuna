import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

type Props = {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  dark?: boolean;
  action?: ReactNode;
};

/** Eyebrow, heavy uppercase heading and optional lead, with an optional action on the right (desktop). */
export function SectionHeading({ eyebrow, title, lead, dark = false, action }: Props) {
  return (
    <div className="mb-7 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[680px]">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2
          className={`mt-2 mb-3 text-[30px] font-black uppercase leading-[1.12] tracking-[-0.02em] sm:mb-4 sm:text-[clamp(34px,3.6vw,48px)] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p className={`m-0 text-base leading-[26px] sm:text-[19px] sm:leading-8 ${dark ? "text-on-maroon-muted" : "text-ink-muted"}`}>
            {lead}
          </p>
        )}
      </div>
      {action && <div className="hidden shrink-0 md:block">{action}</div>}
    </div>
  );
}
