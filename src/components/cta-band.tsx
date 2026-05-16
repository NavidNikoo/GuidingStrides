import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

export function CTABand({
  eyebrow = "Begin your family's journey",
  title = "Ready to take the first step together?",
  description = "Schedule a warm, no pressure consultation. We'll listen to your family's story, answer your questions, and help you understand the path forward.",
  primary = { label: "Schedule Consultation", href: "/contact#consultation" },
  secondary = { label: "Verify Insurance", href: "/insurance" },
  className,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}) {
  return (
    <section className={cn("relative py-20 sm:py-28", className)}>
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-700 via-teal-600 to-mint-500 px-8 py-14 text-white shadow-glow sm:px-14 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            />
            <div className="grain" />
            <div className="relative mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mint-100">
                {eyebrow}
              </p>
              <h2 className="mt-3 font-display text-display-lg text-white text-balance">
                {title}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                {description}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href={primary.href}
                  className="btn rounded-pill bg-white px-7 py-3.5 text-sm font-semibold text-teal-800 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-cream-50"
                >
                  {primary.label}
                </Link>
                <Link
                  href={secondary.href}
                  className="btn rounded-pill bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/40 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20"
                >
                  {secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
