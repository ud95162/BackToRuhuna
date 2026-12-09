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
            title="Find Your Batch. Reconnect with Your Roots."
            lead="From our first days at Ruhuna to the different journeys we have taken since graduation, our shared roots continue to connect us. Discover fellow graduates, reconnect with batchmates and build meaningful personal and professional relationships within the Ruhuna Science alumni community. Wherever you are in the world, your Ruhuna family is never far away."
          />
          <MembersDirectory members={members} />
        </Container>
      </section>
      <JoinUs
        title="Your Ruhuna Journey Continues Here"
        text="All graduates of the Faculty of Science, University of Ruhuna, are welcome to become part of Back to Ruhuna. Reconnect with old friends, expand your professional network, participate in our annual alumni gathering and contribute towards meaningful university initiatives. Together, let us celebrate our shared memories and build a stronger alumni community."
        action="Become a Member"
      />
    </>
  );
}
