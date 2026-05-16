import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
const trustedResources = [
  {
    name: "Autism Speaks Resource Guide",
    href: "https://www.autismspeaks.org/resource-guide",
    description:
      "A searchable guide for autism-related services, support, and educational resources for families.",
    category: "Parent Support",
    icon: "support",
  },
  {
    name: "Early Start Denver Model",
    href: "https://www.esdm.co/",
    description:
      "Information about the Early Start Denver Model, the play-based developmental approach used in early intervention.",
    category: "Early Intervention",
    icon: "early",
  },
  {
    name: "Help Me Grow Orange County",
    href: "https://www.helpmegrowoc.org/",
    description:
      "Local Orange County support connecting families with developmental resources and early childhood services.",
    category: "Local Resource",
    icon: "local",
  },
  {
    name: "Ausome Sauce",
    href: "https://www.ausomesauce.org/",
    description:
      "Community-centered autism resources, support, and education for families.",
    category: "Parent Support",
    icon: "community",
  },
  {
    name: "CHOC Autism & Neurodevelopmental Services",
    href: "https://www.choc.org/programs-services/autism-neurodevelopmental/",
    description:
      "Pediatric autism and neurodevelopmental care resources from CHOC.",
    category: "Clinical Resource",
    icon: "clinical",
  },
] as const;

function CategoryIcon({
  icon,
}: {
  icon: (typeof trustedResources)[number]["icon"];
}) {
  if (icon === "support" || icon === "community") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="h-4 w-4 text-teal-700"
        fill="none"
      >
        <path
          d="M10 17.2s-5.6-3.4-7.4-7C1.5 7.5 2.5 4.5 5.3 3.6c1.7-.5 3.3.1 4.2 1.4.9-1.3 2.5-1.9 4.2-1.4 2.8.9 3.8 3.9 2.7 6.6-1.8 3.6-7.4 7-7.4 7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "early") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="h-4 w-4 text-teal-700"
        fill="none"
      >
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10 6.5v3.8l2.8 1.7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "local") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className="h-4 w-4 text-teal-700"
        fill="none"
      >
        <path
          d="M10 17c2.3-2.6 4.8-5.4 4.8-8.2A4.8 4.8 0 1 0 5.2 8.8C5.2 11.6 7.7 14.4 10 17Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="8.8" r="1.8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="h-4 w-4 text-teal-700"
      fill="none"
    >
      <path
        d="M4.5 5.5h11v9h-11Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M7 8h6M7 10.5h6M7 13h3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Parent Resources: Gentle Guides for the Journey",
  description:
    "Warm, practical resources for parents of children with autism, from getting started with ABA therapy to daily routines and caregiver wellbeing.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        className="resources-hero-ambient"
        eyebrow="Parent Resources"
        title={
          <>
            Warm, practical guides for{" "}
            <span className="text-teal-700">the moments in between.</span>
          </>
        }
        description="Find trusted national resources, local support, and practical guidance for everyday family life, all in one calm and curated place."
      />

      <Section className="relative py-20 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(168,213,186,0.22)_0%,transparent_70%)]"
        />
        <SectionHeader
          eyebrow="Featured Trusted Resources"
          title="Trusted links families can use today."
          description="Vetted organizations, local Orange County support, and evidence-informed resources to help you take the next step with confidence."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {trustedResources.map((resource, i) => (
            <Reveal key={resource.name} delay={i * 0.07} y={18}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-mint-100/80 blur-2xl transition-transform duration-500 group-hover:scale-110"
                />
                <span className="pill-tag w-fit">
                  <CategoryIcon icon={resource.icon} />
                  {resource.category}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink-900">
                  {resource.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">
                  {resource.description}
                </p>
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors duration-300 hover:text-teal-800"
                >
                  Visit Resource
                  <svg
                    aria-hidden
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 opacity-80 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  >
                    <path
                      d="M7 13 13 7M8 7h5v5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand
        className="resources-cta-ambient"
        eyebrow="Need something specific?"
        title="Tell us what would help. We'll point you to it."
        description="Whether it's a quick answer, a referral, or a guide that hasn't been written yet, we're here to help you find your next step."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "See FAQ", href: "/faq" }}
      />
    </>
  );
}
