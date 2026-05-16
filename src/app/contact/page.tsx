import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact: Schedule a Free Consultation",
  description:
    "Reach out to Guiding Strides to schedule a free consultation, verify insurance, or simply ask a question. We're here when you're ready.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            We're so glad you{" "}
            <span className="text-teal-700">reached out.</span>
          </>
        }
        description="Whether you'd like to schedule a consultation, verify insurance, or simply ask a question, we'd love to hear from you. There's no pressure and no commitment."
      />

      <Section className="!pt-4" id="consultation">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-ink-100 bg-white p-8 shadow-soft sm:p-10">
              <SectionHeader
                eyebrow="Schedule a Consultation"
                title={
                  <>
                    Tell us a little about your family.{" "}
                    <span className="text-teal-700">We'll take it from there.</span>
                  </>
                }
              />
              <div className="mt-8" id="verify">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-3xl border border-ink-100 bg-white p-7 shadow-soft">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  Call or email
                </h3>
                <p className="mt-3 text-sm text-ink-600">
                  Prefer a real conversation? We're happy to talk.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li>
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-teal-700 hover:text-teal-800"
                    >
                      {siteConfig.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.emailHref}
                      className="font-semibold text-teal-700 hover:text-teal-800"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-ink-100 bg-white p-7 shadow-soft">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  Hours
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-ink-700">
                  {siteConfig.hours.map((h) => (
                    <li key={h.day} className="flex items-center justify-between">
                      <span>{h.day}</span>
                      <span className="text-ink-500">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-3xl border border-sage-100 bg-gradient-to-br from-mint-100 via-cream-50 to-sage-100 p-7 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                  A note from our team
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">
                  We know reaching out can feel like a big step. Whatever brings
                  you here today, questions, hesitation, or hope, you are welcome.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
