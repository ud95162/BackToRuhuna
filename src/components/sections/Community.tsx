import Image from "next/image";
import { community, testimonial } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-lg bg-surface-100 ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 300px, 50vw" className="object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-[1.04]" />
    </div>
  );
}

function Quote() {
  return (
    <figure className="m-0 flex flex-col justify-between gap-3.5 rounded-lg bg-maroon-700 p-6 text-white sm:gap-6 sm:p-8">
      <span aria-hidden="true" className="h-6 text-[56px] leading-[30px] text-gold-500 sm:h-8 sm:text-[72px] sm:leading-10">
        “
      </span>
      <blockquote className="m-0 text-[18px] italic leading-7 sm:text-[22px] sm:leading-[34px]">{testimonial.quote}</blockquote>
      <figcaption className="border-t border-maroon-800 pt-3 sm:pt-4">
        <b className="block text-[14px] leading-[22px] sm:text-[15px]">{testimonial.name}</b>
      </figcaption>
    </figure>
  );
}

export function Community() {
  const [a, b, c, d, e] = community;
  return (
    <section className="px-5 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,128px)]">
      <Container>
        <div className="mb-6 flex flex-col gap-3 sm:mb-12 lg:flex-row lg:items-start lg:gap-12">
          <div className="lg:flex-[1_1_480px]">
            <Eyebrow>Our Community</Eyebrow>
            <h2 className="mt-2 mb-0 text-[30px] font-black uppercase leading-[1.12] tracking-[-0.02em] sm:text-[clamp(34px,3.6vw,48px)]">
              Friendships That Last a Lifetime
            </h2>
          </div>
          <div className="lg:flex-[1_1_380px]">
            <div className="space-y-4 text-base leading-[26px] text-ink-muted sm:text-[17px] sm:leading-7 lg:mb-6">
              <p className="m-0">
                Our university journey may have ended with graduation, but the friendships and connections we built at
                Ruhuna continue throughout our lives. Back to Ruhuna brings together graduates of the Faculty of Science
                from different batches, professions and countries, creating opportunities to reconnect, share experiences
                and build meaningful professional networks.
              </p>
              <p className="m-0">
                Through our annual alumni gathering, we celebrate our shared memories, strengthen friendships and renew
                our collective commitment to giving back. Wherever life takes us, Ruhuna will always be part of who we are.
              </p>
            </div>
            <Button href="/members" tone="maroon" arrow className="max-lg:hidden">
              Meet Our Members
            </Button>
          </div>
        </div>

        {/* Phones: compact 2-column grid, quote below. Desktop: mosaic with the quote set into it. */}
        <Reveal>
          <div className="grid auto-rows-[140px] grid-cols-2 gap-2.5 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[minmax(230px,auto)] lg:grid-cols-4">
            <Photo {...a} className="row-span-2" />
            <Photo {...b} />
            <div className="hidden row-span-2 lg:block">
              <div className="h-full [&>figure]:h-full">
                <Quote />
              </div>
            </div>
            <Photo {...c} />
            <Photo {...d} className="hidden lg:block" />
            <Photo {...e} className="col-span-2 lg:col-span-1" />
          </div>
        </Reveal>
        <div className="mt-4 lg:hidden">
          <Quote />
        </div>
        <Button href="/members" tone="maroon" arrow block className="mt-5 min-h-[52px] lg:hidden">
          Meet Our Members
        </Button>
      </Container>
    </section>
  );
}
