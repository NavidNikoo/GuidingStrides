"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { ServiceIcon, ServiceIconName } from "@/components/service-icons";

export type ServiceCardData = {
  title: string;
  description: string;
  icon: ServiceIconName;
  href?: string;
  accent?: "sage" | "mint" | "teal" | "lavender" | "cream";
};

const accentMap = {
  sage: "from-sage-100 to-sage-50",
  mint: "from-mint-100 to-mint-50",
  teal: "from-teal-100 to-teal-50",
  lavender: "from-lavender-100 to-lavender-50",
  cream: "from-cream-200 to-cream-50",
} as const;

export function ServiceCard({
  title,
  description,
  icon,
  href,
  accent = "sage",
  index = 0,
}: ServiceCardData & { index?: number }) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.22, 0.61, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="premium-card group h-full"
    >
      <div
        aria-hidden
        className={cn(
          "absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br opacity-70 blur-2xl transition-all duration-500 group-hover:scale-110",
          accentMap[accent]
        )}
      />
      <div className="relative">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white ring-1 ring-sage-100 shadow-soft transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
          <ServiceIcon name={icon} className="h-7 w-7 text-teal-600" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold text-ink-900">
          {title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink-600">
          {description}
        </p>
        {href && (
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-all duration-300 group-hover:gap-3">
            Learn more
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden
            >
              <path
                d="M2.5 7H11.5M11.5 7L7.5 3M11.5 7L7.5 11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block focus:outline-none">
        {content}
      </Link>
    );
  }
  return content;
}
