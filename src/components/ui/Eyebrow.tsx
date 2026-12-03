import type { ReactNode } from "react";

/** Small uppercase label with a short rule, above section headings. */
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`m-0 flex items-center gap-3 text-[11px] font-bold uppercase leading-4 tracking-[0.22em] sm:text-[13px] sm:tracking-[0.24em] ${
        dark ? "text-gold-500" : "text-gold-700"
      }`}
    >
      <span aria-hidden="true" className={`h-px w-6 sm:w-8 ${dark ? "bg-gold-500" : "bg-gold-700"}`} />
      {children}
    </p>
  );
}
