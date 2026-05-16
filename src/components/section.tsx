import { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  background?: "default" | "cream" | "sage" | "white" | "gradient";
};

const bgMap: Record<NonNullable<SectionProps["background"]>, string> = {
  default: "",
  cream: "bg-cream-100",
  sage: "bg-sage-50",
  white: "bg-white",
  gradient: "bg-sage-fade",
};

export function Section({
  children,
  id,
  className,
  containerClassName,
  background = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 py-20 sm:py-24 lg:py-32",
        bgMap[background],
        className
      )}
    >
      <div className={cn("container relative", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="text-display-lg text-balance">{title}</h2>
      {description && (
        <p className="mt-5 text-lg text-ink-600 text-pretty">{description}</p>
      )}
    </div>
  );
}
