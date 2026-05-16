import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { TeamCard } from "@/components/team-card";
import { CTABand } from "@/components/cta-band";
import { team } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Team: Compassionate, Credentialed Clinicians",
  description:
    "Meet the BCBAs, behavior therapists, and family partners behind Guiding Strides. A team dedicated to compassionate, evidence based ABA care.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet the Team"
        title={
          <>
            Clinicians and caregivers who lead with{" "}
            <span className="text-teal-700">science and heart.</span>
          </>
        }
        description="Behind every Guiding Strides program is a team of credentialed professionals who genuinely love the work, and the families they serve."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#consultation" className="btn-primary">
            Schedule Consultation
          </Link>
          <Link href="/careers" className="btn-secondary">
            Join Our Team
          </Link>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Our People"
          title={
            <>
              A growing team of{" "}
              <span className="text-teal-700">therapists who care deeply.</span>
            </>
          }
          description="Meet the people behind Guiding Strides. Leaders, clinicians, and therapists who bring warmth, skill, and genuine care to every family we serve."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </Section>

      <CTABand
        eyebrow="Want to work with us?"
        title="We're growing, gently and intentionally."
        description="If you're a BCBA, RBT, or therapist looking for a team that truly cares about families and each other, we'd love to hear from you."
        primary={{ label: "View Careers", href: "/careers" }}
        secondary={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
