import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="on-dark relative flex h-[760px] flex-col overflow-hidden bg-maroon-800 text-white text-shadow-photo lg:h-auto lg:min-h-[760px]">
      <Image
        src="/images/hero-aerial-golden-hour.jpg"
        alt="Aerial view of the University of Ruhuna campus at Wellamadama at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[42%_center] lg:object-[center_40%]"
      />
      {/* Brand overlay: clear at the top for the maroon header, deepest behind the text. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(46,10,18,0)_0%,rgba(46,10,18,0.15)_22%,rgba(46,10,18,0.75)_52%,rgba(46,10,18,0.93)_100%)] lg:bg-[linear-gradient(180deg,rgba(46,10,18,0)_0%,rgba(46,10,18,0.2)_28%,rgba(46,10,18,0.72)_62%,rgba(46,10,18,0.9)_100%),linear-gradient(90deg,rgba(46,10,18,0.55)_0%,rgba(46,10,18,0.15)_55%,rgba(46,10,18,0)_80%)]"
      />

      <div className="relative mt-auto w-full px-5 pb-12 sm:px-[clamp(16px,4vw,48px)] lg:pt-48 lg:pb-[88px]">
        <div className="max-w-[860px]">
          <p className="m-0 flex items-center gap-3 text-[11px] font-bold uppercase leading-4 tracking-[0.2em] sm:text-[13px] sm:tracking-[0.24em]">
            <span aria-hidden="true" className="h-px w-6 bg-gold-500 sm:w-8" />
            <span className="sm:hidden">Faculty of Science · Ruhuna</span>
            <span className="hidden sm:inline">Faculty of Science · University of Ruhuna</span>
          </p>
          <h1 className="mt-3.5 mb-2.5 text-[50px] font-black uppercase leading-[0.98] tracking-[-0.03em] sm:mt-5 sm:mb-4 sm:text-[clamp(52px,7vw,96px)] sm:leading-[1.02] sm:tracking-[-0.02em]">
            Back to <br className="sm:hidden" />
            Ruhuna
          </h1>
          <p className="mb-4 text-[13px] font-bold uppercase leading-5 tracking-[0.16em] text-gold-100 sm:mb-6 sm:text-[clamp(15px,1.6vw,20px)] sm:leading-[1.5] sm:tracking-[0.22em]">
            Reconnect. Give Back. <br className="sm:hidden" />
            Grow Together.
          </p>
          <p className="mb-7 max-w-[620px] text-base font-semibold leading-[26px] sm:mb-9 sm:text-[19px] sm:leading-8">
            Bringing together Faculty of Science alumni, academics, students and friends of Ruhuna to strengthen our
            community and support the generations who follow.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Button href="#campaigns" tone="gold" arrow className="min-h-[52px]">
              Explore Campaigns
            </Button>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-12 bottom-12 hidden flex-col items-center gap-2 text-[12px] uppercase tracking-[0.24em] lg:flex"
      >
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-on-maroon-muted/50">
          <span className="absolute left-0 block h-4 w-px animate-scroll-cue bg-gold-500" />
        </span>
      </div>
    </section>
  );
}
