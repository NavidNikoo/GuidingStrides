"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/logo";
import { primaryNav } from "@/lib/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500 will-change-[background,box-shadow,backdrop-filter]",
        scrolled
          ? "border-b border-white/70 bg-white/75 backdrop-blur-2xl shadow-[0_12px_34px_-24px_rgba(35,84,85,0.32)]"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between gap-6">
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {primaryNav.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative rounded-pill px-3 py-2 text-sm font-medium text-ink-700 transition-colors duration-300 hover:text-teal-700",
                  isActive && "text-teal-700"
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden
                  className="absolute bottom-1.5 left-3 right-3 h-px origin-left scale-x-0 rounded-full bg-teal-500/70 transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-pill bg-sage-50 shadow-[0_0_24px_rgba(168,213,186,0.32)] ring-1 ring-sage-100"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link href="/contact#consultation" className="btn-primary btn-polished">
            Schedule Consultation
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((p) => !p)}
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-sage-100 lg:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          <span className="relative block h-3 w-5">
            <span
              className={cn(
                "absolute left-0 right-0 top-0 h-0.5 rounded-full bg-ink-800 transition-transform duration-300",
                open && "translate-y-[5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-ink-800 transition-transform duration-300",
                open && "-translate-y-[5px] -rotate-45"
              )}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-20 z-40 bg-cream-50/95 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              aria-label="Mobile"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="container flex flex-col gap-1 py-8"
            >
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-4 text-lg font-medium text-ink-800 transition-colors hover:bg-sage-50 hover:text-teal-700"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-6">
                <Link
                  href="/contact#consultation"
                  className="btn-primary w-full justify-center"
                >
                  Schedule Consultation
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
