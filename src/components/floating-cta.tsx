"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="floating-cta"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed bottom-5 right-5 z-40 hidden md:block"
        >
          <Link
            href="/contact#consultation"
            className="group inline-flex items-center gap-3 rounded-pill bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-glow ring-1 ring-teal-700/20 transition-all hover:-translate-y-0.5 hover:bg-teal-700"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-200 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint-100" />
            </span>
            Schedule a Free Consultation
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
