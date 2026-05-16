"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type FaqItem = {
  q: string;
  a: string;
};

export function FaqAccordion({
  items,
  className,
}: {
  items: FaqItem[];
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-3xl border bg-white/70 backdrop-blur-md transition-all duration-300",
              isOpen
                ? "border-sage-200 shadow-card"
                : "border-ink-100 hover:border-sage-200"
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              id={`faq-trigger-${i}`}
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-start justify-between gap-6 rounded-3xl px-6 py-5 text-left sm:px-8 sm:py-6"
            >
              <span className="font-display text-lg font-semibold text-ink-900 sm:text-xl">
                {item.q}
              </span>
              <span
                aria-hidden
                className={cn(
                  "mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-50 text-teal-700 transition-transform duration-300",
                  isOpen && "rotate-45 bg-teal-600 text-white"
                )}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 1.5V12.5M1.5 7H12.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-base leading-relaxed text-ink-600 sm:px-8 sm:pb-8">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
