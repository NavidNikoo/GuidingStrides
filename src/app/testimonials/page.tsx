import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { CTABand } from "@/components/cta-band";
import { testimonials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Family Stories & Testimonials",
  description:
    "Real reflections from the families we walk beside at Guiding Strides. Moments of growth, connection, and hope.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Family Stories"
        title={
          <>
            Real moments from{" "}
            <span className="text-teal-700">the families we walk beside.</span>
          </>
        }
        description="Every family's path is different, but the throughline is the same. Feeling supported, heard, and never alone."
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </Section>

      <Section background="sage" className="!pt-12">
        <SectionHeader
          eyebrow="Reflections"
          title="Small moments. Lasting change."
          description="These are the everyday milestones parents tell us mean the most."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "A first joyful word",
              body: "After months of building trust, the moment a parent hears their child's voice answering them back.",
            },
            {
              title: "Sharing with a sibling",
              body: "The first time a child offers a beloved toy. A tiny act of connection, a huge moment of growth.",
            },
            {
              title: "A calmer morning",
              body: "Days that used to feel impossible become softer, more predictable, more connected.",
            },
            {
              title: "A confident parent",
              body: "Caregivers who once felt overwhelmed now move through hard moments with practical tools and quiet confidence.",
            },
            {
              title: "A peer friendship",
              body: "Learning the small social rhythms (sharing, taking turns, joining play) that open the door to friendship.",
            },
            {
              title: "School ready",
              body: "Walking into the classroom with the regulation, language, and confidence to learn alongside peers.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="h-full rounded-3xl border border-white/70 bg-white/80 p-7 shadow-soft backdrop-blur-md">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {item.body}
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
