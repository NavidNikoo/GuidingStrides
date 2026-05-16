"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export function BackgroundBlobs({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div
        animate={reduce ? undefined : { x: [0, 30, -10, 0], y: [0, -25, 15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-mint-200/60 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -25, 15, 0], y: [0, 20, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-32 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, 20, -20, 0], y: [0, -15, 25, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-12 left-1/3 h-72 w-72 rounded-full bg-lavender-100/70 blur-3xl"
      />
    </div>
  );
}
