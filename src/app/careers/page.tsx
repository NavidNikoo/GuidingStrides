import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import { ServiceIcon } from "@/components/service-icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers: Join a Team That Truly Cares",
  description:
    "Guiding Strides is hiring BCBAs, RBTs, and family support staff. Join a team that pairs clinical excellence with genuine compassion.",
};

const values = [
  {
    icon: "heart" as const,
    title: "Warm by default",
    body: "We hire for warmth and humility. Skills matter, but how you make families feel matters more.",
  },
  {
    icon: "growth" as const,
    title: "Real growth",
    body: "Mentorship, supervision hours, and a culture that supports your continued learning.",
  },
  {
    icon: "people" as const,
    title: "Collaborative team",
    body: "We share, we ask questions, we celebrate each other. No one carries this work alone.",
  },
  {
    icon: "shield" as const,
    title: "Ethics first",
    body: "We follow the BACB ethics code seriously and create space to raise concerns thoughtfully.",
  },
];

const roles = [
  {
    title: "Board Certified Behavior Analyst (BCBA)",
    type: "Full time · Clinical",
    body: "Lead a small caseload, mentor RBTs, and shape individualized programs alongside families.",
  },
  {
    title: "Registered Behavior Technician (RBT)",
    type: "Full time · Therapy",
    body: "Deliver compassionate, play based ABA therapy in 1:1 sessions under BCBA supervision.",
  },
  {
    title: "Family Partnership Coordinator",
    type: "Full time · Family Support",
    body: "Walk families through intake, insurance, and onboarding with warmth and clarity.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Do meaningful work with{" "}
            <span className="text-teal-700">a team that truly cares.</span>
          </>
        }
        description="If you're looking for a place that values both clinical excellence and human warmth, we'd love to meet you."
      >
        <Link href={siteConfig.emailHref} className="btn-primary">
          Email Our Team
        </Link>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Our Culture"
          title="The kind of team we're building."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-ink-100 bg-white p-7 shadow-soft">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-50 ring-1 ring-sage-100">
                  <ServiceIcon name={v.icon} className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="sage">
        <SectionHeader
          eyebrow="Open Roles"
          title="Where we're hiring right now."
          description="Don't see your role? We always welcome thoughtful introductions."
        />
        <div className="mt-12 grid gap-5">
          {roles.map((role, i) => (
            <Reveal key={role.title} delay={i * 0.05}>
              <article className="group flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/70 bg-white/80 p-7 shadow-soft backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-card sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
                    {role.type}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink-900">
                    {role.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
                    {role.body}
                  </p>
                </div>
                <Link
                  href={`${siteConfig.emailHref}?subject=${encodeURIComponent(
                    `Application: ${role.title}`
                  )}`}
                  className="btn-primary shrink-0"
                >
                  Apply
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand
        eyebrow="Not seeing a perfect fit?"
        title="Introduce yourself anyway."
        description="If our values resonate, we'd genuinely love to hear from you. The right person is always worth meeting."
        primary={{ label: "Email Our Team", href: siteConfig.emailHref }}
        secondary={{ label: "About Us", href: "/about" }}
      />
    </>
  );
}
