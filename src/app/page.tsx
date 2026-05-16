import Link from "next/link";
import { HomeHero } from "@/components/home/hero";
import { Section, SectionHeader } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { ServiceIcon } from "@/components/service-icons";
import { ProcessTimeline } from "@/components/process-timeline";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { FaqAccordion } from "@/components/faq-accordion";
import { TeamCard } from "@/components/team-card";
import { StatCounter } from "@/components/stat-counter";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import {
  faqs,
  processSteps,
  services,
  team,
  testimonials,
  trustPillars,
  insuranceHighlights,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Trust ribbon / stats */}
      <Section className="!pt-10 !pb-10 sm:!pt-12 sm:!pb-12">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 rounded-3xl bg-white/70 p-8 shadow-soft ring-1 ring-sage-100 backdrop-blur-md sm:grid-cols-4">
            <StatCounter value={100} suffix="%" label="Family centered care" />
            <StatCounter value={1} suffix=":1" label="Therapist ratios" />
            <StatCounter value={5} suffix=" steps" label="Clear intake process" />
            <StatCounter value={7} suffix=" days" label="Avg. insurance verify" />
          </div>
        </Reveal>
      </Section>

      {/* Services */}
      <Section id="services" background="default">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Our Services"
            title={
              <>
                Compassionate, evidence based{" "}
                <span className="text-teal-700">care for every step.</span>
              </>
            }
            description="From early intervention to school readiness, every program is built around your child as an individual and your family as a whole."
          />
          <Link
            href="/services"
            className="btn-ghost shrink-0 self-start text-sm md:self-auto"
          >
            All services →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>
      </Section>

      {/* Why families choose us */}
      <Section background="sage">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-mint-200/50 blur-3xl"
        />
        <SectionHeader
          eyebrow="Why Families Choose Guiding Strides"
          align="center"
          title={
            <>
              Care that feels like family,{" "}
              <span className="text-teal-700">delivered with clinical excellence.</span>
            </>
          }
          description="We pair the warmth of a family practice with the rigor of evidence based therapy, so you never have to choose between feeling cared for and feeling confident."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustPillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.05}>
              <div className="h-full rounded-3xl border border-white/70 bg-white/80 p-7 shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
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

      {/* Process */}
      <Section id="process">
        <SectionHeader
          eyebrow="Our Process"
          align="center"
          title={
            <>
              A clear path forward,{" "}
              <span className="text-teal-700">from your very first call.</span>
            </>
          }
          description="We've designed every step to feel reassuring, transparent, and supportive of overwhelmed families."
        />
        <div className="mt-16">
          <ProcessTimeline steps={processSteps} />
        </div>
      </Section>

      {/* Early Intervention spotlight */}
      <Section background="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-mint-100 via-cream-50 to-sage-100 p-10 shadow-soft ring-1 ring-sage-100">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-mint-200/70 blur-3xl"
                />
                <div className="grain" />
                <div className="relative">
                  <span className="pill-tag">Ages 12 months to 5 years</span>
                  <h3 className="mt-5 font-display text-display-md text-balance">
                    The Early Start Denver Model (ESDM). Gentle, joyful, deeply
                    effective.
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-ink-700">
                    For our youngest learners, we use ESDM, a play based and
                    naturalistic approach that meets children in their world and
                    helps them grow through connection, curiosity, and trust.
                  </p>
                  <Link
                    href="/early-intervention"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:gap-3"
                  >
                    Learn about Early Intervention →
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5">
              <SectionHeader
                eyebrow="Early Intervention"
                title={
                  <>
                    The earliest years are{" "}
                    <span className="text-teal-700">the most powerful.</span>
                  </>
                }
                description="Research consistently shows that early, gentle, evidence based intervention can shape lifelong outcomes. We are here for those tender, hopeful years."
              />
              <ul className="space-y-3">
                {[
                  "Play based, child led sessions",
                  "Strong family partnership and coaching",
                  "Naturalistic teaching woven into daily moments",
                  "Compassionate, developmentally informed therapists",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-2xl bg-cream-50 p-4 ring-1 ring-cream-200"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
                        <path
                          d="m3.5 8.5 2.5 2.5L12.5 5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed text-ink-700">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Insurance */}
      <Section background="cream">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <SectionHeader
              eyebrow="Insurance Support"
              title={
                <>
                  Insurance shouldn't feel like a maze.{" "}
                  <span className="text-teal-700">We'll walk you through it.</span>
                </>
              }
              description="Our team handles benefit verification, advocates for your child's care, and translates insurance language into clear next steps."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/insurance" className="btn-primary">
                Verify My Insurance
              </Link>
              <Link href="/contact" className="btn-secondary">
                Talk to Our Team
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              {insuranceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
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

      {/* Testimonials */}
      <Section id="testimonials">
        <SectionHeader
          eyebrow="Family Stories"
          align="center"
          title={
            <>
              The words of the{" "}
              <span className="text-teal-700">families we walk beside.</span>
            </>
          }
          description="Every story is unique, but the feeling is the same: heard, supported, and never alone on the journey."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </Section>

      {/* Team preview */}
      <Section background="sage">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Meet the Team"
            title={
              <>
                A team that listens first,{" "}
                <span className="text-teal-700">leads with heart.</span>
              </>
            }
            description="Our clinicians and therapists bring deep training, real compassion, and a genuine love for the families they serve."
          />
          <Link href="/team" className="btn-ghost shrink-0 self-start text-sm md:self-auto">
            Meet everyone →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.slice(0, 4).map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </Section>

      {/* FAQ preview */}
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <SectionHeader
              eyebrow="FAQ"
              title={
                <>
                  Honest answers to{" "}
                  <span className="text-teal-700">the questions parents ask us most.</span>
                </>
              }
              description="If you don't see your question here, we'd love to talk. Reach out anytime. No pressure, no scripts."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/faq" className="btn-secondary">
                See full FAQ
              </Link>
              <Link href="/contact" className="btn-primary">
                Ask Us Anything
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={faqs.slice(0, 5)} />
          </Reveal>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
