"use client";

import { motion } from "framer-motion";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent lg:block"
      />
      {steps.map((step, i) => (
        <motion.li
          key={step.number}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.22, 0.61, 0.36, 1],
          }}
          className="relative"
        >
          <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-card ring-1 ring-sage-100">
            <span className="font-display text-2xl font-semibold text-teal-700">
              {step.number}
            </span>
          </div>
          <div className="mt-5 rounded-3xl border border-ink-100 bg-white/80 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sage-200 hover:shadow-soft">
            <h3 className="font-display text-lg font-semibold text-ink-900">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              {step.description}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
