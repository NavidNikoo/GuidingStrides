"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type StatCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label?: string;
};

export function StatCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 1800,
  label,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setCurrent(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const animate = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-display-md font-semibold text-teal-700">
        {prefix}
        {current.toLocaleString()}
        {suffix}
      </div>
      {label && (
        <div className="mt-2 text-sm font-medium text-ink-600">{label}</div>
      )}
    </div>
  );
}
