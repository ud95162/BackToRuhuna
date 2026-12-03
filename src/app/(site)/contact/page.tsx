import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Back to Ruhuna team at the Faculty of Science, University of Ruhuna.",
};

// Optional public contact details, set in .env.local. Shown only when provided.
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE;

export default function ContactPage() {
  return (
    <section className="px-5 pt-28 pb-16 sm:px-[clamp(16px,4vw,48px)] sm:pt-36 sm:pb-[clamp(64px,9vw,112px)]">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          lead="Questions about membership, campaigns or scholarships? Send us a message and we will get back to you."
        />
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
          <ContactForm />
          <aside className="space-y-6 text-[15px] leading-6 text-ink-muted">
            <div>
              <h2 className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em] text-ink">Visit</h2>
              <p className="m-0">
                Faculty of Science, University of Ruhuna
                <br />
                Wellamadama, Matara
                <br />
                Sri Lanka
              </p>
            </div>
            {email && (
              <div>
                <h2 className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em] text-ink">Email</h2>
                <a href={`mailto:${email}`} className="text-maroon-700">{email}</a>
              </div>
            )}
            {phone && (
              <div>
                <h2 className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.14em] text-ink">Phone</h2>
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-maroon-700">{phone}</a>
              </div>
            )}
          </aside>
        </div>
      </Container>
    </section>
  );
}
