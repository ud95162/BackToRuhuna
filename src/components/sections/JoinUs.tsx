import Image from "next/image";
import { Button } from "@/components/ui/Button";

type Props = { title?: string; text?: string; action?: string };

export function JoinUs({
  title = "Once a Ruhuna Graduate. Always Part of Ruhuna.",
  text = "Whether you graduated recently or decades ago, wherever you are in the world, you are part of our Ruhuna Science family. Reconnect with friends, celebrate our shared journey and contribute towards meaningful initiatives that support the university and future generations. Together, we can make a lasting difference.",
  action = "Join Our Community",
}: Props) {
  return (
    <section className="on-dark relative overflow-hidden bg-maroon-900 px-5 py-24 text-center text-white sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(120px,14vw,200px)]">
      <Image
        src="/images/campus-across-water.jpg"
        alt="University of Ruhuna buildings seen across the water"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(46,10,18,0.5)_0%,rgba(46,10,18,0.8)_50%,rgba(46,10,18,0.55)_100%)]"
      />
      <div className="relative mx-auto max-w-[820px] text-shadow-photo">
        <p className="m-0 text-[11px] font-bold uppercase leading-4 tracking-[0.22em] sm:text-[13px] sm:tracking-[0.24em]">
          <span className="inline-block border-b-[3px] border-gold-500 pb-2 sm:pb-2.5">Join Us</span>
        </p>
        <h2 className="mt-[18px] mb-3.5 text-[30px] font-black uppercase leading-[1.12] tracking-[-0.02em] sm:mt-5 sm:mb-4 sm:text-[clamp(36px,4.4vw,60px)] sm:tracking-[-0.015em]">
          {title}
        </h2>
        <p className="mx-auto mb-7 max-w-[620px] text-base font-semibold leading-[26px] sm:mb-9 sm:text-[19px] sm:leading-8">
          {text}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
          <Button href="/contact" tone="gold" arrow className="min-h-[52px]">
            {action}
          </Button>
        </div>
      </div>
    </section>
  );
}
