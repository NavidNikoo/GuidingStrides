import type { ServiceCardData } from "@/components/service-card";
import type { FaqItem } from "@/components/faq-accordion";
import type { Testimonial } from "@/components/testimonial-carousel";
import type { TeamMember } from "@/components/team-card";
import type { ProcessStep } from "@/components/process-timeline";

export const services: ServiceCardData[] = [
  {
    title: "Family-Centered Care",
    description:
      "Collaborative care that actively involves families and caregivers through communication, education, and shared support.",
    icon: "heart",
    href: "/services#family-centered-care",
    accent: "sage",
  },
  {
    title: "Individual & Social Skills Therapy",
    description:
      "Personalized therapy focused on communication, social connection, adaptive skills, and confidence in everyday environments.",
    icon: "people",
    href: "/services#individual-social-skills-therapy",
    accent: "mint",
  },
  {
    title: "Applied Behavior Analysis (ABA)",
    description:
      "BCBA-guided, evidence-based intervention that promotes positive behaviors, reduces challenges, and builds meaningful skills.",
    icon: "compass",
    href: "/services#applied-behavior-analysis",
    accent: "teal",
  },
  {
    title: "Early Start Denver Model (ESDM)",
    description:
      "Play-based early intervention that blends ABA principles with developmental and relationship-based strategies.",
    icon: "spark",
    href: "/services#early-start-denver-model",
    accent: "lavender",
  },
  {
    title: "Groups",
    description:
      "Evidence-based group support for friendship skills, adaptive skills, problem solving, self-awareness, and peer connection.",
    icon: "speech",
    href: "/services#groups",
    accent: "cream",
  },
  {
    title: "School Support",
    description:
      "Collaborative support in Orange County school environments so learners can build skills in less restrictive settings.",
    icon: "school",
    href: "/services#school-support",
    accent: "sage",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "We start with a warm conversation to understand your child, your hopes, and your questions.",
  },
  {
    number: "02",
    title: "Insurance Verification",
    description:
      "Our team handles the paperwork and walks you through your benefits with clarity.",
  },
  {
    number: "03",
    title: "Assessment",
    description:
      "A thoughtful, play based assessment to understand your child's strengths and developmental needs.",
  },
  {
    number: "04",
    title: "Personalized Plan",
    description:
      "A treatment plan written with you, centered on meaningful goals for your family.",
  },
  {
    number: "05",
    title: "Ongoing Support",
    description:
      "Caring therapists, regular progress reviews, and a partnership that grows with your child.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "From our first call, we felt heard. The team didn't just create a plan. They walked beside us through every milestone. Our son is more connected, more confident, and more himself than ever.",
    name: "A mother of a 4 year old",
    role: "Guiding Strides family",
  },
  {
    quote:
      "We came in overwhelmed and unsure. We're leaving each session with practical tools, real progress, and the feeling that we finally have a team in our corner.",
    name: "Parents of two siblings",
    role: "Guiding Strides family",
  },
  {
    quote:
      "The therapists are warm, professional, and endlessly patient. Our daughter actually looks forward to her sessions. As a parent, that means everything.",
    name: "A father of a 3 year old",
    role: "Guiding Strides family",
  },
];

export const faqs: FaqItem[] = [
  {
    q: "What is ABA therapy, in plain language?",
    a: "Applied Behavior Analysis (ABA) is an evidence based approach that uses warm, structured learning experiences to help children build communication, social, play, and daily living skills. At Guiding Strides, ABA is delivered in a way that is gentle, play based, and tailored to your child as an individual.",
  },
  {
    q: "What ages do you support?",
    a: "We specialize in early intervention for toddlers and preschoolers, and we also serve school aged children. Every program is designed around your child's developmental stage and your family's priorities.",
  },
  {
    q: "How long does therapy typically last?",
    a: "Every child's path is different. Some families work with us for several months, others for a few years. We continuously revisit goals together so therapy reflects your child's growth, never a fixed timeline.",
  },
  {
    q: "Will I be involved in my child's therapy?",
    a: "Absolutely. Parent partnership is at the heart of our model. We meet with you regularly, share strategies that work in real moments of family life, and celebrate every step together.",
  },
  {
    q: "What does a typical session look like?",
    a: "Sessions are calm, joyful, and structured around play. Therapists follow your child's interests, build trust first, and weave learning into meaningful activities. Never forcing, always inviting.",
  },
  {
    q: "How do I get started?",
    a: "Begin with a free consultation. We'll listen to your story, answer questions, and walk you through next steps with zero pressure. You can reach out anytime through our contact page or by phone.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Hazel Vickers",
    role: "Lead BCBA",
    credentials: "CEO",
    initials: "HV",
    accent: "sage",
  },
  {
    name: "Jen Nguyen",
    role: "Lead BCBA",
    credentials: "COO",
    initials: "JN",
    accent: "mint",
  },
  {
    name: "Dalia Moreno",
    role: "Office Manager",
    initials: "DM",
    accent: "teal",
  },
  {
    name: "Iris Santamaria",
    role: "Education Lead",
    initials: "IS",
    accent: "lavender",
  },
  {
    name: "Ella Scherffius",
    role: "Senior Behavioral Therapist",
    credentials: "RBT",
    initials: "ES",
    accent: "mint",
  },
  {
    name: "Mitchell Dorsey",
    role: "Behavioral Therapist",
    credentials: "RBT",
    initials: "MD",
    accent: "teal",
  },
  {
    name: "Hawa Sherazai",
    role: "Behavioral Therapist",
    credentials: "RBT",
    initials: "HS",
    accent: "sage",
  },
  {
    name: "Liseth",
    role: "Behavioral Therapist",
    initials: "L",
    accent: "lavender",
  },
  {
    name: "Sam Mendoza",
    role: "Behavioral Therapist",
    initials: "SM",
    accent: "sage",
  },
  {
    name: "Sammy Jimenez",
    role: "Behavioral Therapist",
    initials: "SJ",
    accent: "mint",
  },
];

export const trustPillars = [
  {
    title: "Compassionate Care",
    description:
      "Every child is met with patience, warmth, and respect for who they already are.",
    icon: "heart" as const,
  },
  {
    title: "Individualized Treatment",
    description:
      "Programs are crafted around your child's strengths, interests, and goals. Never a template.",
    icon: "compass" as const,
  },
  {
    title: "Experienced Staff",
    description:
      "Our team includes BCBAs and trained therapists who care deeply about your family.",
    icon: "shield" as const,
  },
  {
    title: "Evidence Based Therapy",
    description:
      "We follow the research and refine our approach with ongoing measurement and reflection.",
    icon: "growth" as const,
  },
  {
    title: "Family Centered Approach",
    description:
      "Parents and caregivers are partners in every decision and every milestone.",
    icon: "people" as const,
  },
  {
    title: "Joyful Learning",
    description:
      "Therapy that meets children through play, connection, and the things they love.",
    icon: "spark" as const,
  },
];

export const insuranceHighlights = [
  {
    title: "We handle the paperwork",
    description:
      "Our intake team verifies coverage, communicates with your insurer, and translates the details into plain language.",
  },
  {
    title: "Clear next steps",
    description:
      "You'll know what's covered, what to expect, and what your family will be responsible for. No surprises.",
  },
  {
    title: "Ongoing advocacy",
    description:
      "If something changes with your plan, we work alongside you to keep your child's care uninterrupted.",
  },
];

export const insuranceFaq: FaqItem[] = [
  {
    q: "Which insurance plans do you accept?",
    a: "Guiding Strides currently accepts Aetna, Anthem, Magellan, Cigna, and CalOptima. Coverage can still vary by individual plan, so the fastest way to confirm your benefits is to send us your insurance information and we'll verify it for you at no cost.",
  },
  {
    q: "How long does verification take?",
    a: "Most insurance verifications are completed within a few business days. We'll keep you informed every step of the way.",
  },
  {
    q: "What if my plan doesn't cover ABA?",
    a: "If coverage is limited or unavailable, we'll talk through options openly. We never want finances to be a barrier to having an honest conversation.",
  },
];

export const resources = [
  {
    title: "Understanding ABA: A Parent's Primer",
    description:
      "A gentle introduction to what ABA therapy is, what it isn't, and what to expect in your first weeks.",
    tag: "Getting Started",
  },
  {
    title: "Talking with Your Child about Therapy",
    description:
      "Simple, warm scripts for introducing therapy to your child in age appropriate language.",
    tag: "Family Communication",
  },
  {
    title: "Building Calm Morning Routines",
    description:
      "Strategies to ease transitions, reduce overwhelm, and start the day with connection.",
    tag: "Daily Routines",
  },
  {
    title: "Sensory Friendly Play Ideas",
    description:
      "Affordable, joyful activities you can try at home to support regulation and connection.",
    tag: "Play & Connection",
  },
  {
    title: "Preparing for a New School Year",
    description:
      "Practical steps to help your child, and you, feel ready for classroom transitions.",
    tag: "School & Community",
  },
  {
    title: "Caring for the Caregiver",
    description:
      "Permission, reminders, and small practices to support your own wellbeing along the way.",
    tag: "Parent Wellbeing",
  },
];
