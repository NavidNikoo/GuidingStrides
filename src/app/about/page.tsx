import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import { ServiceIcon } from "@/components/service-icons";
import { trustPillars } from "@/lib/content";

export const metadata: Metadata = {
  title: "About: A Family Centered ABA Clinic",
  description:
    "Learn about Guiding Strides, a family centered ABA therapy clinic guided by compassion, science, and a deep belief in every child's potential.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Guiding Strides"
        title={
          <>
            A clinic built on{" "}
            <span className="text-teal-700">compassion, partnership, and hope.</span>
          </>
        }
        description="We believe every child deserves to be met where they are, and every family deserves to feel supported, informed, and never alone. That belief shapes everything we do."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#consultation" className="btn-primary">
            Schedule Consultation
          </Link>
          <Link href="/team" className="btn-secondary">
            Meet the Team
          </Link>
        </div>
      </PageHero>

      <Section background="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeader
              eyebrow="Our Mission"
              title={
                <>
                  Helping children take{" "}
                  <span className="text-teal-700">guided strides</span>, at their pace, with their family beside them.
                </>
              }
              description="We exist to make high quality, evidence based ABA therapy feel warm, accessible, and deeply human. We measure success not just in skills gained, but in confidence built, for children and for parents."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4">
              {[
                {
                  title: "Compassion at the center",
                  body: "We lead with patience, dignity, and a deep respect for every child's individuality.",
                },
                {
                  title: "Science as our compass",
                  body: "Our work is grounded in current research and refined through ongoing measurement.",
                },
                {
                  title: "Family as our partner",
                  body: "We do this with you, never just for you. Your voice shapes the path forward.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft"
                >
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section background="sage">
        <SectionHeader
          eyebrow="What We Stand For"
          align="center"
          title={
            <>
              The values that guide{" "}
              <span className="text-teal-700">every session, every conversation.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.05}>
              <div className="h-full rounded-3xl border border-white/70 bg-white/80 p-7 shadow-soft backdrop-blur-md">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-50 ring-1 ring-sage-100">
                  <ServiceIcon name={pillar.icon} className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  );
}
