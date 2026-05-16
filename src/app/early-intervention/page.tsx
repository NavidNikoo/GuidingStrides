import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import { ServiceIcon } from "@/components/service-icons";

export const metadata: Metadata = {
  title: "Early Intervention & ESDM: Play Based Therapy for Young Children",
  description:
    "Guiding Strides uses the Early Start Denver Model (ESDM) to support toddlers and preschoolers with autism through joyful, play based, family centered therapy.",
};

const pillars = [
  {
    icon: "spark" as const,
    title: "Playful Learning",
    body: "Every session is built around play. Learning feels joyful and natural because it happens through the things your child already loves.",
  },
  {
    icon: "compass" as const,
    title: "Tailored for Each Child",
    body: "No two children are alike. We build each program around your child's unique interests, strengths, and pace.",
  },
  {
    icon: "people" as const,
    title: "Building Friendships",
    body: "Connection is at the heart of everything. We create warm, supported environments where children feel safe, seen, and ready to grow.",
  },
  {
    icon: "growth" as const,
    title: "Skills for Everywhere",
    body: "What your child learns in sessions is designed to carry over into real life, at home, at school, and everywhere in between.",
  },
  {
    icon: "parent" as const,
    title: "Teamwork with Families",
    body: "You are a vital part of your child's team. We involve you in every step, share what we're working on, and give you tools to keep progress moving at home.",
  },
];

const everydayMoments = [
  "Snack time and mealtime",
  "Bath and bedtime routines",
  "Story time and books",
  "Transitions between activities",
  "Sibling and peer interactions",
  "Playground and outdoor play",
  "Grocery store outings",
  "Communication during play",
];

const inPractice = [
  {
    step: "01",
    title: "Following your child's lead",
    body: "Therapists tune into what your child is excited about in the moment and build learning opportunities right there, naturally and without force.",
  },
  {
    step: "02",
    title: "Turning play into progress",
    body: "A shared toy, a peekaboo game, a favorite book. These become gentle doorways to communication, social connection, and new skills.",
  },
  {
    step: "03",
    title: "Building emotional safety",
    body: "Trust comes before goals. Our therapists invest time in forming real relationships so your child feels secure, happy, and ready to learn.",
  },
  {
    step: "04",
    title: "Celebrating small wins",
    body: "Every attempt matters. We cheer for the tiny moments because they add up to the breakthroughs that change everything.",
  },
];

export default function EarlyInterventionPage() {
  return (
    <>
      <PageHero
        eyebrow="Early Intervention · ESDM"
        title={
          <>
            The earliest years are{" "}
            <span className="text-teal-700">profoundly powerful.</span>
          </>
        }
        description="At Guiding Strides, we use the Early Start Denver Model (ESDM) to make learning an exciting, joyful journey. Play based, relationship centered, and shaped entirely around your child."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#consultation" className="btn-primary">
            Schedule Consultation
          </Link>
          <Link href="/services" className="btn-secondary">
            All Services
          </Link>
        </div>
      </PageHero>

      {/* What is ESDM — intro split */}
      <Section background="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionHeader
              eyebrow="What is ESDM"
              title={
                <>
                  Learning that feels like{" "}
                  <span className="text-teal-700">play, because it is.</span>
                </>
              }
              description="The Early Start Denver Model blends the science of ABA with the warmth of developmental therapy. It is designed for toddlers and preschoolers, and it centers on one core belief: children learn best through joy, relationships, and natural interactions."
            />
            <p className="mt-5 text-base leading-relaxed text-ink-600">
              We weave ESDM principles throughout all of our services for young learners. Whether your child is working on communication, social skills, or daily routines, the approach stays the same: follow their lead, build on their strengths, and make every moment feel safe and meaningful.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Developed at UC Davis", sub: "Decades of peer reviewed research" },
                { label: "Ages 12 months to 5 years", sub: "Designed for the earliest window" },
                { label: "Play based sessions", sub: "Learning through joy and connection" },
                { label: "Family centered", sub: "Parents are partners, always" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-ink-100 bg-white p-5 shadow-soft"
                >
                  <p className="font-display text-base font-semibold text-ink-900">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-ink-500">{item.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Five pillars */}
      <Section background="sage">
        <SectionHeader
          eyebrow="How We Do It"
          align="center"
          title={
            <>
              Five ways ESDM shapes{" "}
              <span className="text-teal-700">every session we run.</span>
            </>
          }
          description="These aren't just principles. They are the lived experience of every child and family who walks through our doors."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.05}>
              <div className="h-full rounded-3xl border border-white/70 bg-white/80 p-7 shadow-soft backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-50 ring-1 ring-mint-100">
                  <ServiceIcon name={pillar.icon} className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">
                  {pillar.body}
                </p>
              </div>
            </Reveal>
          ))}
          {/* Sixth "filler" card with a closing message */}
          <Reveal delay={pillars.length * 0.05}>
            <div className="h-full overflow-hidden rounded-3xl bg-gradient-to-br from-teal-600 to-mint-500 p-7 shadow-glow">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Our promise
              </p>
              <p className="mt-3 font-display text-xl font-semibold leading-snug text-white">
                Every child's journey is filled with joy, progress, and the people who believe in them.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* What ESDM looks like in practice */}
      <Section background="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <SectionHeader
              eyebrow="In Practice"
              title={
                <>
                  What an ESDM session{" "}
                  <span className="text-teal-700">actually looks like.</span>
                </>
              }
              description="Sessions don't look like therapy in the traditional sense. They look like play. Warm, intentional, and full of small moments that build into something meaningful."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="space-y-4">
              {inPractice.map((item) => (
                <li
                  key={item.step}
                  className="flex gap-5 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <span className="font-display text-3xl font-semibold text-teal-200 shrink-0 leading-none mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* Everyday moments */}
      <Section background="sage">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <SectionHeader
              eyebrow="Skills for Everywhere"
              title={
                <>
                  Learning that lives in{" "}
                  <span className="text-teal-700">your real daily life.</span>
                </>
              }
              description="Skills practiced once a week rarely stick. That's why we design therapy to travel home with your family, woven into the routines and moments you already share."
            />
            <p className="mt-5 text-sm leading-relaxed text-ink-600">
              We coach caregivers to spot and use natural learning opportunities throughout the day, so progress doesn't pause when sessions end.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {everydayMoments.map((m) => (
                <li
                  key={m}
                  className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm text-ink-800 backdrop-blur-md"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
                      <path
                        d="m3.5 8.5 2.5 2.5L12.5 5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Family partnership */}
      <Section background="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-mint-100 via-cream-50 to-sage-100 p-10 shadow-soft ring-1 ring-sage-100">
              <div className="grain" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
                  Teamwork with families
                </p>
                <h3 className="mt-4 font-display text-display-md text-balance text-ink-900">
                  You are a crucial part of your child's journey.
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink-700">
                  We love having families on the team. You know your child better than anyone, and that knowledge shapes everything we do together.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "We keep you in the loop every step of the way",
                    "You help shape goals and priorities",
                    "We share practical tools you can use at home",
                    "Progress continues beyond the clinic walls",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-ink-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden>
                          <path
                            d="m3.5 8.5 2.5 2.5L12.5 5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeader
              eyebrow="Family Partnership"
              title={
                <>
                  Progress continues{" "}
                  <span className="text-teal-700">at home, too.</span>
                </>
              }
              description="Family involvement is not optional. It is central to how ESDM works. When caregivers are equipped and engaged, children learn faster, generalize skills more broadly, and feel more supported overall."
            />
            <p className="mt-5 text-sm leading-relaxed text-ink-600">
              We provide coaching, resources, and regular check ins so you always feel confident, informed, and genuinely part of the team, not just a bystander watching from the sideline.
            </p>
          </Reveal>
        </div>
      </Section>

      <CTABand
        eyebrow="Ready when you are"
        title="Curious if ESDM is right for your child?"
        description="Let's start with a conversation. No commitment, no pressure. Just a warm, supportive chat with someone who has walked this path with many families before."
      />
    </>
  );
}
