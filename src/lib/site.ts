export const siteConfig = {
  name: "Guiding Strides",
  legalName: "Guiding Strides LLC",
  tagline: "Compassionate ABA therapy for the families who need it most",
  description:
    "Guiding Strides is a family centered ABA therapy clinic supporting children with autism through compassionate, evidence based care, early intervention, and parent partnership.",
  url: "https://guidingstrides.com",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@guidingstrides.com",
  emailHref: "mailto:hello@guidingstrides.com",
  address: {
    line1: "Guiding Strides Clinic",
    line2: "Welcoming families across the community",
  },
  hours: [
    { day: "Monday to Friday", time: "8:00 AM to 6:00 PM" },
    { day: "Saturday", time: "By appointment" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
  },
} as const;

type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "ESDM", href: "/early-intervention" },
  { label: "Insurance", href: "/insurance" },
  { label: "Process", href: "/intake-process" },
  { label: "Team", href: "/team" },
  { label: "Resources", href: "/resources" },
  { label: "FAQ", href: "/faq" },
];

export const footerNav: Record<string, NavItem[]> = {
  Clinic: [
    { label: "About", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Family-Centered Care", href: "/services#family-centered-care" },
    { label: "Applied Behavior Analysis", href: "/services#applied-behavior-analysis" },
    { label: "Early Start Denver Model", href: "/services#early-start-denver-model" },
    { label: "School Support", href: "/services#school-support" },
  ],
  Families: [
    { label: "Insurance & Verification", href: "/insurance" },
    { label: "Intake Process", href: "/intake-process" },
    { label: "Parent Resources", href: "/resources" },
    { label: "Success Stories", href: "/testimonials" },
    { label: "FAQ", href: "/faq" },
  ],
};
