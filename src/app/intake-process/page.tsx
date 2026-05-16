import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { ProcessTimeline } from "@/components/process-timeline";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Intake Process: A Clear Path from First Call to First Session",
  description:
    "A transparent, reassuring intake process. From consultation to insurance verification to your child's personalized treatment plan.",
};

const detail = [
  {
    title: "What happens in the consultation?",
    body: "A friendly 20 to 30 minute conversation. We'll listen to your story, answer questions, and help you understand whether Guiding Strides is the right fit.",
  },
  {
    title: "How long until we start?",
    body: "Every family's timeline is different. Once benefits are verified and the assessment is complete, most families begin therapy within a few weeks.",
  },
  {
    title: "Will you walk us through it?",
    body: "Always. You'll have a dedicated point of contact who keeps you informed, answers questions, and makes sure nothing falls through the cracks.",
  },
];

export default function IntakeProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Intake Process"
        title={
          <>
            A clear path forward,{" "}
            <span className="text-teal-700">from your very first call.</span>
          </>
        }
        description="We've designed every step of intake to feel reassuring, transparent, and supportive. You'll always know what's next."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#consultation" className="btn-primary">
            Start with a Consultation
          </Link>
          <Link href="/insurance" className="btn-secondary">
            Verify Insurance First
          </Link>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="Five Steps"
          align="center"
          title="From first hello to ongoing support."
        />
        <div className="mt-16">
          <ProcessTimeline steps={processSteps} />
        </div>
      </Section>

      <Section background="cream">
        <SectionHeader
          eyebrow="What to Expect"
          title="Honest answers to questions parents ask before getting started."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {detail.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-ink-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {d.body}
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
