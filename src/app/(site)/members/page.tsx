import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MembersDirectory } from "@/components/sections/MembersDirectory";
import { JoinUs } from "@/components/sections/JoinUs";
import { getMembers } from "@/lib/members";

export const metadata: Metadata = {
  title: "Members",
  description: "Find and reconnect with Faculty of Science alumni, by batch, department and location.",
};

export const revalidate = 60;

export default async function MembersPage() {
  const members = await getMembers();
  return (
    <>
      <section className="px-5 pt-28 pb-16 sm:px-[clamp(16px,4vw,48px)] sm:pt-36 sm:pb-[clamp(64px,9vw,112px)]">
        <Container>
          <SectionHeading
            eyebrow="Members"
            title="Find Your Batch"
            lead="Reconnect with classmates and fellow alumni of the Faculty of Science. Only members who agreed to be listed appear here."
          />
          <MembersDirectory members={members} />
        </Container>
      </section>
      <JoinUs />
    </>
  );
}
