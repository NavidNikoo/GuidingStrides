import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { FaqAccordion } from "@/components/faq-accordion";
import { CTABand } from "@/components/cta-band";
import { faqs, insuranceFaq } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ: Honest Answers for Families",
  description:
    "Answers to common questions about ABA therapy, early intervention, insurance, and what it's like to work with Guiding Strides.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently Asked"
        title={
          <>
            Honest answers to{" "}
            <span className="text-teal-700">the questions parents ask us most.</span>
          </>
        }
        description="We've gathered the questions we hear most often. If yours isn't here, please reach out. There's no question too small."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Ask Us Anything
          </Link>
          <Link href="/intake-process" className="btn-secondary">
            See Our Process
          </Link>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="About Our Therapy"
          title="ABA, early intervention, and what to expect."
        />
        <div className="mt-10">
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      <Section background="sage">
        <SectionHeader
          eyebrow="Insurance"
          title="Coverage, verification, and benefits."
        />
        <div className="mt-10">
          <FaqAccordion items={insuranceFaq} />
        </div>
      </Section>

      <CTABand />
    </>
  );
}
