import Image from "next/image";
import { reasons } from "@/lib/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function WhyRuhuna() {
  return (
    <section className="border-y border-line bg-white px-5 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,128px)]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        {/* Collage: gate top-left, hillside building overlapping bottom-right, heritage badge bottom-left. */}
        <Reveal className="relative h-[360px] sm:h-[clamp(440px,48vw,640px)] lg:flex-[7_1_440px]">
          <div className="group absolute top-0 left-0 h-[70%] w-[72%] overflow-hidden rounded-xl bg-surface-100 sm:w-[68%] sm:rounded-2xl">
            <Image
              src="/images/science-gate.jpg"
              alt="Entrance gate of the Faculty of Science, University of Ruhuna"
              fill
              sizes="(min-width: 1024px) 480px, 72vw"
              className="object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-[1.04]"
            />
          </div>
          <div className="group absolute right-0 bottom-0 h-1/2 w-[60%] overflow-hidden rounded-xl border-[6px] border-white bg-surface-100 shadow-lift sm:h-[52%] sm:w-[58%] sm:rounded-2xl sm:border-8">
            <Image
              src="/images/hillside-building.jpg"
              alt="Faculty building with stone steps on the hillside at Wellamadama"
              fill
              sizes="(min-width: 1024px) 420px, 60vw"
              className="object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-[1.04]"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[36%] max-w-[220px] rounded-[10px] bg-maroon-700 p-3.5 text-white sm:w-[38%] sm:rounded-xl sm:px-[22px] sm:py-5">
            <span className="block text-[22px] font-black leading-[26px] sm:text-[clamp(28px,3vw,40px)] sm:leading-[1.1]">Since 1978</span>
            <span className="text-[11px] leading-4 text-on-maroon-muted sm:text-[13px] sm:leading-5">
              <span className="sm:hidden">Faculty of Science, University of Ruhuna</span>
              <span className="hidden sm:inline">Shaping scientists at the Faculty of Science, University of Ruhuna</span>
            </span>
          </div>
        </Reveal>

        <div className="lg:flex-[5_1_380px]">
          <Eyebrow>Why Back to Ruhuna</Eyebrow>
          <h2 className="mt-2 mb-4 text-[30px] font-black uppercase leading-[1.12] tracking-[-0.02em] sm:mb-5 sm:text-[clamp(34px,3.6vw,48px)]">
            Giving Back to the Place That Shaped Us
          </h2>
          <div className="mb-6 space-y-4 text-base leading-[26px] text-ink-muted sm:mb-8 sm:text-[17px] sm:leading-7">
            <p className="m-0">
              The University of Ruhuna gave us more than an education. It gave us knowledge, opportunities, friendships
              and experiences that shaped our lives.
            </p>
            <p className="m-0">
              Back to Ruhuna was created with a simple purpose — to bring together graduates of the Faculty of Science
              and provide a common platform to give something back to the university that made us who we are today.
              Through collective contributions, transparent fund management and meaningful alumni engagement, we aim to
              create a lasting legacy for future generations.
            </p>
          </div>
          <ol className="m-0 grid list-none gap-x-8 p-0 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <li key={r.title} className="flex gap-3.5 border-t border-line py-3.5 sm:gap-4 sm:py-4">
                <span className="min-w-7 text-[18px] font-black leading-6 text-gold-700 sm:min-w-8 sm:text-[22px] sm:leading-7">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <b className="block text-[15px] leading-[22px] sm:text-base sm:leading-6">{r.title}</b>
                  <span className="text-[14px] leading-[21px] text-ink-muted sm:leading-[22px]">{r.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
