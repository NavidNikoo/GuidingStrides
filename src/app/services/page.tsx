import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeader } from "@/components/section";
import { ServiceCard } from "@/components/service-card";
import { Reveal } from "@/components/reveal";
import { CTABand } from "@/components/cta-band";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services: Family-Centered ABA, ESDM, Groups, and School Support",
  description:
    "Explore Guiding Strides' family-centered autism services, including ABA, ESDM, individual and social skills therapy, groups, and school support in Orange County.",
};

const serviceDetails = [
  {
    id: "family-centered-care",
    title: "Family-Centered Care",
    body: "We understand that the journey with autism is a collaborative one, and we actively involve families and caregivers in every step of the process. By fostering open communication and providing resources and education, we empower families to actively participate in their loved one's development and well-being.",
    bullets: [
      "Open family communication",
      "Caregiver education and resources",
      "Collaborative treatment planning",
    ],
  },
  {
    id: "individual-social-skills-therapy",
    title: "Individual and Social Skills Therapy",
    body: "Welcome to Guiding Strides LLC, your dedicated partner on the journey of autism intervention. Our clinic offers a comprehensive range of services designed to address the diverse needs of individuals on the autism spectrum. Each individual is unique, and our services reflect a commitment to personalized care, fostering growth, and creating a pathway to success.",
    bullets: [
      "Personalized care",
      "Social and adaptive skill growth",
      "Pathway-focused support",
    ],
  },
  {
    id: "applied-behavior-analysis",
    title: "Applied Behavior Analysis (ABA)",
    body: "Our ABA services form the cornerstone of our intervention approach. Guided by Board Certified Behavior Analysts (BCBAs), our ABA services focus on understanding behavior and implementing evidence-based strategies to promote positive behaviors, reduce challenging behaviors, and facilitate skill development. With individualized treatment plans, our ABA services extend beyond therapy sessions to encompass a holistic and family-centered approach.",
    bullets: [
      "BCBA-guided services",
      "Evidence-based strategies",
      "Individualized treatment plans",
    ],
  },
  {
    id: "early-start-denver-model",
    title: "The Early Start Denver Model (ESDM)",
    body: "For our youngest learners, we integrate The Early Start Denver Model into our services. This evidence-based early intervention approach combines principles from ABA with developmental and relationship-based strategies. Through play-based activities and naturalistic teaching methods, we aim to enhance communication, social skills, and overall development, providing a strong foundation for future learning.",
    bullets: [
      "Evidence-based early intervention",
      "Play-based activities",
      "Naturalistic teaching methods",
    ],
  },
  {
    id: "groups",
    title: "Groups",
    body: "Our groups are designed to guide learners through understanding their everyday environment as it relates to others. Using evidence-based strategies, we focus on the development of friendship skills, adaptive skills, problem solving, and self-awareness. Peer models are incorporated in the groups to help learners acquire social and pragmatic skills. Group ratios are based on the individual's needs.",
    bullets: [
      "Friendship skills",
      "Problem solving and self-awareness",
      "Individualized group ratios",
    ],
  },
  {
    id: "school-support",
    title: "School Support",
    body: "The location in which services are provided is an integral part of the treatment plan and necessary for treatment goals to be met. We collaborate with several schools throughout Orange County to provide support services in the learner's academic environment. This provides an opportunity for children to participate in a less restrictive school environment with social skills support.",
    bullets: [
      "Orange County school collaboration",
      "Academic environment support",
      "Less restrictive learning settings",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Care designed around{" "}
            <span className="text-teal-700">your child, and your family.</span>
          </>
        }
        description="Guiding Strides LLC offers family-centered autism intervention shaped around each learner's needs, with personalized support across clinic, group, home, and school environments."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact#consultation" className="btn-primary">
            Schedule Consultation
          </Link>
          <Link href="/insurance" className="btn-secondary">
            Verify Insurance
          </Link>
        </div>
      </PageHero>

      <Section>
        <SectionHeader
          eyebrow="What We Offer"
          title={
            <>
              Services we offer for{" "}
              <span className="text-teal-700">growth, connection, and support.</span>
            </>
          }
          description="Explore Guiding Strides LLC's core services, each designed to support individuals on the autism spectrum through personalized, evidence-based care."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>
      </Section>

      <Section background="cream" className="!pt-12">
        <div className="space-y-16">
          {serviceDetails.map((service, i) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="grid scroll-mt-28 items-start gap-10 rounded-[2rem] border border-ink-100 bg-white p-8 shadow-soft lg:grid-cols-[1fr_1.4fr] lg:p-12"
              >
                <div>
                  <span className="pill-tag">Service 0{i + 1}</span>
                  <h2 className="mt-4 font-display text-display-md text-balance">
                    {service.title}
                  </h2>
                </div>
                <div>
                  <p className="text-base leading-relaxed text-ink-700">
                    {service.body}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                    {service.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-2xl bg-sage-50 px-4 py-3 text-sm text-ink-700 ring-1 ring-sage-100"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  );
}
