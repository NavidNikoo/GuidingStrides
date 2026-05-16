import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { insuranceFaq, insuranceHighlights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insurance & Verification: We Handle the Paperwork",
  description:
    "Guiding Strides verifies insurance benefits for ABA therapy and walks families through coverage in plain language. Let us handle the paperwork.",
};

const steps = [
  {
    n: "01",
    title: "Send us your info",
    body: "Share your insurance card and a few details. It takes about three minutes.",
  },
  {
    n: "02",
    title: "We verify benefits",
    body: "Our team contacts your insurer and reviews your coverage thoroughly.",
  },
  {
    n: "03",
    title: "We explain everything",
    body: "You'll receive a clear, jargon free summary, and we'll happily answer every question.",
  },
];

const acceptedInsurances = [
  {
    name: "Aetna",
    image: "/images/insurance/aetna.png",
    note: "Commercial plans",
  },
  {
    name: "Anthem",
    image: "/images/insurance/anthem.png",
    note: "Commercial plans",
  },
  {
    name: "Magellan",
    image: "/images/insurance/magellan.png",
    note: "Behavioral health plans",
  },
  {
    name: "Cigna",
    image: "/images/insurance/cigna.png",
    note: "Commercial plans",
  },
  {
    name: "CalOptima",
    image: "/images/insurance/caloptima.png",
    note: "Orange County Medi-Cal",
  },
];

export default function InsurancePage() {
  return (
    <>
      <PageHero
        className="resources-hero-ambient"
        eyebrow="Insurance Support"
        title={
          <>
            Insurance shouldn't be{" "}
            <span className="text-teal-700">another thing to worry about.</span>
          </>
        }
        description="Guiding Strides currently accepts Aetna, Anthem, Magellan, Cigna, and CalOptima. We verify your benefits for free, explain coverage in plain language, and help you understand the next step."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#verify" className="btn-primary btn-polished">
            Verify My Insurance
          </Link>
          <Link href="/contact" className="btn-secondary btn-polished">
            Ask a Question
          </Link>
        </div>
      </PageHero>

      <Section className="!pt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[min(52rem,90vw)] -translate-x-1/2 rounded-full bg-mint-100/50 blur-3xl"
        />
        <SectionHeader
          eyebrow="Accepted Insurance"
          align="center"
          title={
            <>
              Plans we currently{" "}
              <span className="text-teal-700">accept and verify for families.</span>
            </>
          }
          description="Coverage and authorization requirements can vary by plan. Send us your insurance card and our team will confirm benefits before services begin."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {acceptedInsurances.map((insurance, i) => (
            <Reveal key={insurance.name} delay={i * 0.06} y={18}>
              <article className="group relative flex h-full min-h-44 flex-col justify-between overflow-hidden rounded-3xl border border-ink-100 bg-white/85 p-5 text-center shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-mint-100 to-teal-100 opacity-70 blur-2xl transition-transform duration-500 group-hover:scale-125"
                />
                <div className="relative flex h-20 items-center justify-center rounded-2xl bg-white px-4 ring-1 ring-sage-100 transition-transform duration-500 group-hover:scale-[1.02]">
                  <Image
                    src={insurance.image}
                    alt={`${insurance.name} insurance logo`}
                    width={180}
                    height={80}
                    className="max-h-14 w-auto object-contain"
                  />
                </div>
                <div className="relative mt-5">
                  <h3 className="font-display text-xl font-semibold text-ink-900">
                    {insurance.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-teal-700">
                    {insurance.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.34}>
          <div className="mx-auto mt-8 max-w-3xl rounded-3xl border border-sage-100 bg-sage-50/80 p-5 text-center shadow-soft backdrop-blur">
            <p className="text-sm leading-relaxed text-ink-700">
              Not sure which plan you have? Send us a photo of your card and
              we&apos;ll check eligibility, benefits, authorizations, and next
              steps for you.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section background="white">
        <SectionHeader
          eyebrow="How It Works"
          align="center"
          title={
            <>
              Three simple steps.{" "}
              <span className="text-teal-700">We do the heavy lifting.</span>
            </>
          }
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-ink-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                <span className="font-display text-3xl font-semibold text-teal-700">
                  {s.n}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section background="sage">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <SectionHeader
              eyebrow="Why families relax with us"
              title={
                <>
                  Less paperwork.{" "}
                  <span className="text-teal-700">More time with your child.</span>
                </>
              }
              description="We keep the process calm, transparent, and organized so you know what is covered, what needs authorization, and what happens next."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-4">
              {insuranceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-md"
                >
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Insurance FAQ"
          title={
            <>
              Common questions about{" "}
              <span className="text-teal-700">benefits, plans, and coverage.</span>
            </>
          }
        />
        <div className="mt-10">
          <FaqAccordion items={insuranceFaq} />
        </div>
      </Section>

      <CTABand
        className="resources-cta-ambient"
        eyebrow="Insurance, sorted"
        title="Send us your card and we'll handle the rest."
        description="We will review your current plan, verify ABA benefits, and explain the results clearly before you make any decisions."
        primary={{ label: "Verify Insurance", href: "/contact#verify" }}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />
    </>
  );
}
