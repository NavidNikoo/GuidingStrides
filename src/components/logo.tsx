import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";

export function Logo({
  className,
  showWordmark = true,
  size = 44,
}: {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span
        className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-sage-100 transition-transform duration-500 group-hover:rotate-[-3deg]"
        style={{ width: size, height: size }}
      >
        <Image
          src="/images/logo.png"
          alt=""
          width={size}
          height={size}
          priority
          className="h-full w-full object-contain p-1"
        />
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-lg font-semibold text-ink-900">
            Guiding Strides
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-teal-700">
            ABA Therapy
          </span>
        </span>
      )}
    </Link>
  );
}
