"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialCarousel({
  testimonials,
  className,
}: {
  testimonials: Testimonial[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % testimonials.length),
    [testimonials.length]
  );
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const id = window.setInterval(next, 7000);
    return () => window.clearInterval(id);
  }, [next]);

  return (
    <div className={cn("relative", className)}>
      <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-soft ring-1 ring-sage-100 sm:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-mint-100/70 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-lavender-100/60 blur-3xl"
        />
        <svg
          aria-hidden
          width="56"
          height="56"
          viewBox="0 0 56 56"
          className="relative text-teal-200"
          fill="currentColor"
        >
          <path d="M12 36c0-9 6-16 14-18l1 3c-5 2-9 6-9 11h6v12H12V36Zm22 0c0-9 6-16 14-18l1 3c-5 2-9 6-9 11h6v12H34V36Z" />
        </svg>

        <div className="relative mt-2 min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <p className="font-display text-xl leading-relaxed text-ink-800 sm:text-2xl">
                “{testimonials[index].quote}”
              </p>
              <footer className="mt-6 text-sm">
                <p className="font-semibold text-ink-900">
                  {testimonials[index].name}
                </p>
                <p className="text-ink-500">{testimonials[index].role}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="relative mt-8 flex items-center justify-between">
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index
                    ? "w-8 bg-teal-600"
                    : "w-3 bg-sage-200 hover:bg-sage-300"
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sage-50 text-ink-700 transition-colors hover:bg-sage-100"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-white transition-colors hover:bg-teal-700"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
