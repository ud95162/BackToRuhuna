import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { JoinUs } from "@/components/sections/JoinUs";
import { Button } from "@/components/ui/Button";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Back to Ruhuna, the Faculty of Science alumni initiative of the University of Ruhuna.",
};

// Google Maps without an API key: the embed and directions links both take a plain place query.
const place = encodeURIComponent("Faculty of Science, University of Ruhuna, Wellamadama, Matara, Sri Lanka");
const mapEmbed = `https://www.google.com/maps?q=${place}&z=16&output=embed`;
const directions = `https://www.google.com/maps/dir/?api=1&destination=${place}`;

const topics = [
  { title: "Membership", text: "Assistance with alumni registration, member profiles and membership-related inquiries." },
  { title: "Contributions", text: "Information about our fundraising programmes, contributions and payment-related inquiries." },
  { title: "Project Funding", text: "Guidance on submitting project proposals, funding approvals and supported initiatives." },
  { title: "Alumni Activities", text: "Information about annual gatherings, networking and other alumni engagement activities." },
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
            lead="Whether you are looking to reconnect with fellow alumni, contribute towards a fundraising programme, propose a meaningful university initiative or participate in our annual gathering, we would love to hear from you. Together, let us strengthen our Ruhuna Science community and give back to the place that shaped our lives."
          />
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px] lg:gap-8">
            <ContactForm />
            <aside className="grid gap-6">
              <div className={card}>
                <Eyebrow>Contact Information</Eyebrow>
                <p className={cardText}>
                  <b className="block text-ink">Back to Ruhuna</b>
                  Faculty of Science Alumni Initiative
                  <br />
                  {contact.address}
                </p>
                <p className={cardText}>
                  Email:{" "}
                  <a href={`mailto:${contact.email}`} className="break-all font-bold text-maroon-700">
                    {contact.email}
                  </a>
                  <br />
                  Website:{" "}
                  <a href={`https://${contact.website}`} className="break-all font-bold text-maroon-700">
                    {contact.website}
                  </a>
                </p>
              </div>
              <div className={card}>
                <Eyebrow>Members</Eyebrow>
                <h2 className="m-0 mt-4 text-[18px] font-extrabold leading-6">Already Part of Our Community?</h2>
                <p className="m-0 mt-2 mb-5 text-[15px] leading-6 text-ink-muted">
                  Access the Members Portal to manage your profile, stay connected with fellow graduates and follow our
                  fundraising programmes.
                </p>
                <Button href="/portal" tone="maroon" arrow>
                  Members Portal
                </Button>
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
          <h2 id="find-us" className="m-0 mb-2 text-[24px] font-black uppercase leading-tight tracking-[-0.01em] sm:text-[30px]">Find Us</h2>
          <p className="m-0 mb-6 text-[15px] leading-6 text-ink-muted">
            University of Ruhuna, Wellamadama, Matara, Sri Lanka.{" "}
            <a href={directions} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Get directions →
            </a>
          </p>
          <Reveal>
            <div className="overflow-hidden rounded-xl border border-line bg-surface-100 sm:rounded-2xl">
              <iframe
                src={mapEmbed}
                title="Map showing the University of Ruhuna at Wellamadama"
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
