import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { JoinUs } from "@/components/sections/JoinUs";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Back to Ruhuna team at the Faculty of Science, University of Ruhuna.",
};

// Optional public contact details, set in .env.local. Shown only when provided.
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE;

// Google Maps without an API key: the embed and directions links both take a plain place query.
const place = encodeURIComponent("Faculty of Science, University of Ruhuna, Wellamadama, Matara, Sri Lanka");
const mapEmbed = `https://www.google.com/maps?q=${place}&z=16&output=embed`;
const directions = `https://www.google.com/maps/dir/?api=1&destination=${place}`;

const topics = [
  { title: "Membership", text: "Joining the network, your profile and the annual fee." },
  { title: "Campaigns and donations", text: "How to give, receipts and where the money goes." },
  { title: "Scholarships", text: "Funding a named award or asking about support." },
  { title: "Volunteering", text: "Mentoring students or helping to run an event." },
];

// Same section spacing, card and sub-heading styles as the About and Members pages.
const pad = "px-5 py-16 sm:px-[clamp(16px,4vw,48px)] sm:py-[clamp(64px,9vw,112px)]";
const card = "rounded-lg border border-line bg-white p-6 shadow-card sm:p-8";
const subHead = "m-0 mb-6 text-[24px] font-black uppercase leading-tight tracking-[-0.01em] sm:text-[30px]";
const cardText = "m-0 mt-4 text-[15px] leading-6 text-ink-muted";
const linkCls = "mt-3 inline-block text-[15px] font-bold text-maroon-700 underline-offset-4 hover:underline";

export default function ContactPage() {
  return (
    <>
      <section className="px-5 pt-28 pb-16 sm:px-[clamp(16px,4vw,48px)] sm:pt-36 sm:pb-[clamp(64px,9vw,112px)]">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Get in Touch"
            lead="Questions about membership, campaigns or scholarships? Send us a message and we will get back to you."
          />
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
            <ContactForm />
            <aside className="grid gap-6">
              <div className={card}>
                <Eyebrow>Visit us</Eyebrow>
                <p className={cardText}>
                  Faculty of Science, University of Ruhuna
                  <br />
                  Wellamadama, Matara, Sri Lanka
                </p>
                <a href={directions} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  Get directions →
                </a>
              </div>
              {(email || phone) && (
                <div className={card}>
                  <Eyebrow>Reach us</Eyebrow>
                  <p className={cardText}>
                    {email && (
                      <a href={`mailto:${email}`} className="block break-all font-bold text-maroon-700">
                        {email}
                      </a>
                    )}
                    {phone && (
                      <a href={`tel:${phone.replace(/\s/g, "")}`} className="block font-bold text-maroon-700">
                        {phone}
                      </a>
                    )}
                  </p>
                </div>
              )}
              <div className={card}>
                <Eyebrow>Members</Eyebrow>
                <p className={cardText}>See your profile, membership and giving history.</p>
                <Link href="/portal" className={linkCls}>
                  Members Portal →
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className={`border-t border-line bg-surface-100 ${pad}`}>
        <Container>
          <h2 className={subHead}>How We Can Help</h2>
          <ul className="m-0 grid list-none gap-x-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((t) => (
              <li key={t.title} className="border-t border-line-strong py-4">
                <b className="block text-base leading-6 text-maroon-700 sm:text-[18px]">{t.title}</b>
                <span className="text-[14px] leading-[22px] text-ink-muted sm:text-[15px]">{t.text}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="find-us" className={pad}>
        <Container>
          <h2 id="find-us" className={subHead}>Find Us</h2>
          <Reveal>
            <div className="overflow-hidden rounded-xl border border-line bg-surface-100 sm:rounded-2xl">
              <iframe
                src={mapEmbed}
                title="Map showing the Faculty of Science, University of Ruhuna"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[360px] w-full border-0 sm:h-[460px]"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <JoinUs />
    </>
  );
}
