"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { BackgroundBlobs } from "@/components/background-blobs";

const heroLines = [
  "Helping children",
  <>
    <span className="relative inline-block">
      <span className="relative z-10 bg-gradient-to-r from-teal-700 via-mint-500 to-sage-500 bg-clip-text text-transparent">
        thrive
      </span>
      <svg
        aria-hidden
        viewBox="0 0 220 14"
        className="absolute -bottom-2 left-0 h-3 w-full text-mint-300"
        fill="none"
      >
        <path
          d="M2 9C40 2 90 2 140 6C170 8 200 10 218 6"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </span>{" "}
    through compassionate ABA therapy.
  </>,
] as const;

type HeroParticle = {
  className: string;
  duration: number;
  delay?: number;
};

const particles: HeroParticle[] = [
  { className: "left-[6%] top-[28%] h-1.5 w-1.5 bg-mint-300/60 blur-[1px]", duration: 15 },
  { className: "left-[18%] top-[72%] h-1 w-1 bg-teal-300/50", duration: 18, delay: 1.2 },
  { className: "left-[48%] top-[18%] h-2 w-2 bg-white/70 blur-[2px]", duration: 20, delay: 0.5 },
  { className: "right-[22%] top-[34%] h-1.5 w-1.5 bg-sage-300/55 blur-[1px]", duration: 17, delay: 1.8 },
  { className: "right-[9%] top-[66%] h-1 w-1 bg-teal-300/45", duration: 22, delay: 0.9 },
];

const textContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

const textLine = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.82, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export function HomeHero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 24, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 24, mass: 0.4 });
  const cardOneX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const cardOneY = useTransform(springY, [-0.5, 0.5], [-6, 6]);
  const cardTwoX = useTransform(springX, [-0.5, 0.5], [7, -7]);
  const cardTwoY = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const visualX = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const visualMouseY = useTransform(springY, [-0.5, 0.5], [-4, 4]);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const particleY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const visualScrollY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce) return;

    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36 lg:pb-12"
    >
      <BackgroundBlobs />
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: backgroundY }}
        className="hero-mesh-ambient absolute inset-0 bg-hero-mesh [mask-image:linear-gradient(180deg,black_60%,transparent)]"
      />
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: particleY }}
        className="pointer-events-none absolute inset-0"
      >
        {particles.map((particle, index) => (
          <motion.span
            key={index}
            animate={
              reduce
                ? undefined
                : { y: [0, -14, 0], x: [0, index % 2 ? -8 : 8, 0], opacity: [0.25, 0.7, 0.25] }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay ?? 0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute rounded-full shadow-[0_0_18px_rgba(116,188,188,0.35)] ${particle.className}`}
          />
        ))}
      </motion.div>

      <div className="container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                ABA Therapy · Early Intervention · Family Care
              </span>
            </motion.div>

            <motion.h1
              variants={textContainer}
              initial="hidden"
              animate="visible"
              className="mt-6 text-display-2xl text-balance"
            >
              {heroLines.map((line, index) => (
                <span key={index} className="block overflow-hidden pb-1">
                  <motion.span variants={textLine} className="block">
                    {line}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-ink-600 sm:text-xl"
            >
              Guiding Strides is a family centered clinic supporting children with
              autism through warm, evidence based therapy. We walk beside you,
              one gentle step at a time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
              className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.025 }}
                whileTap={{ scale: 0.985 }}
              >
                <Link href="/contact#consultation" className="btn-primary btn-polished">
                  Schedule Consultation
                  <span aria-hidden>→</span>
                </Link>
              </motion.div>
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.025 }}
                whileTap={{ scale: 0.985 }}
              >
                <Link href="/insurance" className="btn-secondary btn-polished">
                  Verify Insurance
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-12 flex flex-wrap items-center gap-6 text-sm text-ink-500"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mint-100 text-teal-700">
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
                    <path
                      d="m3.5 8.5 2.5 2.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>BCBA led therapy teams</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mint-100 text-teal-700">
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
                    <path
                      d="m3.5 8.5 2.5 2.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>Insurance support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mint-100 text-teal-700">
                  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden>
                    <path
                      d="m3.5 8.5 2.5 2.5L12.5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>Family centered care</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
            style={reduce ? undefined : { x: visualX, y: visualScrollY }}
            className="relative mx-auto w-full max-w-lg"
          >
            <motion.div
              className="relative aspect-square w-full"
              style={reduce ? undefined : { y: visualMouseY }}
            >
              <motion.div
                aria-hidden
                animate={
                  reduce
                    ? undefined
                    : { scale: [1, 1.05, 1], opacity: [0.34, 0.48, 0.34] }
                }
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(116,188,188,0.34)_0%,rgba(168,213,186,0.16)_42%,transparent_72%)] blur-2xl"
              />
              <motion.div
                aria-hidden
                animate={reduce ? undefined : { rotate: [0, 6, -3, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-6 rounded-[42%_58%_60%_40%/55%_45%_55%_45%] bg-gradient-to-br from-sage-200 via-mint-200 to-teal-200 opacity-80 blur-[2px]"
              />
              <motion.div
                aria-hidden
                animate={reduce ? undefined : { rotate: [0, -8, 4, 0] }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-2 rounded-[58%_42%_45%_55%/45%_55%_45%_55%] bg-gradient-to-tr from-cream-100 via-white to-mint-100 shadow-card"
              />
              <motion.div
                animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, 1.2, -0.8, 0] }}
                transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex h-full w-full items-center justify-center"
              >
                <Image
                  src="/images/logo.png"
                  alt="Guiding Strides logo"
                  width={520}
                  height={520}
                  priority
                  className="relative h-[78%] w-[78%] object-contain drop-shadow-[0_18px_30px_rgba(46,109,111,0.18)]"
                />
              </motion.div>

              {/* Floating chips */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -7, 0] }}
                transition={{
                  delay: 0.6,
                  duration: reduce ? 0.6 : 7.5,
                  repeat: reduce ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 top-10"
              >
                <motion.div
                  style={reduce ? undefined : { x: cardOneX, y: cardOneY }}
                  whileHover={reduce ? undefined : { scale: 1.025, y: -8 }}
                  className="group flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 shadow-card backdrop-blur-md ring-1 ring-sage-100 transition-shadow duration-500 hover:shadow-glow"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-mint-100 text-teal-700 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden>
                      <path
                        d="M10 18s-7-4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 17 8c0 6-7 10-7 10Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
                      Family first
                    </p>
                    <p className="text-sm font-semibold text-ink-900">
                      Warm, gentle care
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, 8, 0] }}
                transition={{
                  delay: 0.8,
                  duration: reduce ? 0.6 : 8.5,
                  repeat: reduce ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 bottom-8"
              >
                <motion.div
                  style={reduce ? undefined : { x: cardTwoX, y: cardTwoY }}
                  whileHover={reduce ? undefined : { scale: 1.025, y: -8 }}
                  className="group flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 shadow-card backdrop-blur-md ring-1 ring-sage-100 transition-shadow duration-500 hover:shadow-glow"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-100 text-teal-700 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden>
                      <path
                        d="M4 16V8m6 8V4m6 12v-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-ink-500">
                      Real progress
                    </p>
                    <p className="text-sm font-semibold text-ink-900">
                      Steps that matter
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* sparkle particles */}
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-12 top-6 inline-block h-2 w-2 rounded-full bg-mint-300"
              />
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute left-16 bottom-16 inline-block h-1.5 w-1.5 rounded-full bg-teal-300"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
