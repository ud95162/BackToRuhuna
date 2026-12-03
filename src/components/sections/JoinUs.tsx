import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function JoinUs() {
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
          Your Journey Started at Ruhuna. Your Impact Can Start Here.
        </h2>
        <p className="mx-auto mb-7 max-w-[620px] text-base font-semibold leading-[26px] sm:mb-9 sm:text-[19px] sm:leading-8">
          Whether you graduated last year or decades ago, there is a place for you. Reconnect with your batch, mentor a
          student, or support a campaign that matters to you.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
          {/* CLIENT PREVIEW: hidden until the page is approved. Uncomment to restore. Original href: "/campaigns" */}
          <Button href="/#campaigns" tone="gold" arrow className="min-h-[52px]">
            Support a Campaign
          </Button>
        </div>
      </div>
    </section>
  );
}
