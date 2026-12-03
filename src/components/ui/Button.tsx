import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "maroon" | "gold" | "white";

const tones: Record<Tone, string> = {
  // Light grounds
  maroon: "border-maroon-700 text-maroon-700 hover:bg-maroon-700 hover:text-white",
  // Dark or photo grounds: the lead action
  gold: "border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-maroon-900 hover:[text-shadow:none]",
  // Dark or photo grounds: the second action
  white: "border-white text-white hover:bg-white hover:text-maroon-700 hover:[text-shadow:none]",
};

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-[1.5px] bg-transparent px-6 text-[13px] font-bold uppercase tracking-[0.12em] no-underline transition-colors duration-200 sm:text-[14px]";

type Props = {
  href: string;
  tone?: Tone;
  arrow?: boolean;
  block?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

/** Outlined button (the chosen style). Fills with its own colour on hover. */
export function Button({ href, tone = "maroon", arrow, block, className = "", children, ...rest }: Props) {
  return (
    <Link href={href} className={`${base} ${tones[tone]} ${block ? "w-full" : ""} ${className}`} {...rest}>
      {children}
      {arrow && (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      )}
    </Link>
  );
}

/** CLIENT PREVIEW: looks like a Button but links nowhere and has no hover fill. */
export function StaticButton({
  tone = "maroon",
  block,
  className = "",
  children,
}: {
  tone?: Tone;
  block?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const colour = tones[tone].split(" ").filter((c) => !c.startsWith("hover:")).join(" ");
  return <span className={`${base} ${colour} cursor-default ${block ? "w-full" : ""} ${className}`}>{children}</span>;
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-maroon-700 no-underline underline-offset-4 hover:underline sm:text-[13px] ${className}`}
    >
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}
