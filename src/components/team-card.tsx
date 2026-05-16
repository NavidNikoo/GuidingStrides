"use client";

import { motion } from "framer-motion";

export type TeamMember = {
  name: string;
  role: string;
  credentials?: string;
  specialty?: string;
  initials: string;
  accent?: "sage" | "mint" | "teal" | "lavender";
};

const accentBg = {
  sage: "from-sage-200 to-sage-100",
  mint: "from-mint-200 to-mint-100",
  teal: "from-teal-200 to-teal-100",
  lavender: "from-lavender-200 to-lavender-100",
} as const;

export function TeamCard({
  member,
  index = 0,
}: {
  member: TeamMember;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        ease: [0.22, 0.61, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
    >
      <div
        className={`relative mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br ${
          accentBg[member.accent ?? "sage"]
        } shadow-soft ring-4 ring-white transition-transform duration-500 group-hover:scale-105`}
      >
        <span className="font-display text-3xl font-semibold text-teal-700">
          {member.initials}
        </span>
      </div>
      <div className="mt-5 text-center">
        <h3 className="font-display text-lg font-semibold text-ink-900">
          {member.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-teal-700">{member.role}</p>
        {member.credentials && (
          <p className="mt-1 text-xs uppercase tracking-wider text-ink-500">
            {member.credentials}
          </p>
        )}
        {member.specialty && (
          <p className="mt-3 text-sm leading-relaxed text-ink-600">
            {member.specialty}
          </p>
        )}
      </div>
    </motion.article>
  );
}
