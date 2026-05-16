import { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = "left",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-24",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-hero-mesh"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-mint-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-lavender-100/60 blur-3xl"
      />

      <div className="container relative">
        <div
          className={cn(
            "max-w-3xl",
            align === "center" && "mx-auto text-center"
          )}
        >
          <Reveal>
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-display-xl text-balance">{title}</h1>
          </Reveal>
          {description && (
            <Reveal delay={0.12}>
              <p className="mt-6 text-lg text-ink-600 text-pretty sm:text-xl">
                {description}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.18} className="mt-8">
              {children}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
