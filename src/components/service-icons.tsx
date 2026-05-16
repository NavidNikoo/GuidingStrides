import { cn } from "@/lib/cn";

export type ServiceIconName =
  | "heart"
  | "spark"
  | "people"
  | "parent"
  | "school"
  | "compass"
  | "puzzle"
  | "growth"
  | "shield"
  | "speech";

type Props = {
  name: ServiceIconName;
  className?: string;
};

export function ServiceIcon({ name, className }: Props) {
  const cls = cn("h-6 w-6", className);
  switch (name) {
    case "heart":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M12 20.5s-7.5-4.6-9.5-9.4C1.1 7.7 3.4 4.5 6.8 4.5c2 0 3.5 1.2 4.2 2.3.7-1.1 2.2-2.3 4.2-2.3 3.4 0 5.7 3.2 4.3 6.6-2 4.8-9.5 9.4-9.5 9.4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "people":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M3 19c.7-3 3.3-4.5 6-4.5s5.3 1.5 6 4.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M15.5 19c.4-2.2 2.1-3.5 4-3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "parent":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <circle cx="9" cy="7" r="3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="11" r="2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M3 20c.5-3 3-5 6-5s5.5 2 6 5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14 20c.3-1.8 1.7-3 3.5-3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "school":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M2.5 9 12 4l9.5 5L12 14 2.5 9Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M6 11v5c0 .6 2.7 2 6 2s6-1.4 6-2v-5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M20 9v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "compass":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="m15 9-2 5-5 2 2-5 5-2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "puzzle":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M10 4h4v2.5a1.5 1.5 0 0 0 3 0V6h2v4h-.5a1.5 1.5 0 0 0 0 3h.5v4h-4v-.5a1.5 1.5 0 0 0-3 0V20H6v-4h.5a1.5 1.5 0 0 0 0-3H6V9h4V6.5a1.5 1.5 0 0 0 0-2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "growth":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M4 20V8m0 0c0-2.2 1.8-4 4-4 1.2 0 2 .5 2 .5M4 8c0 2.2 1.8 4 4 4 1.2 0 2-.5 2-.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14 20V12m0 0c0-2.2 1.8-4 4-4 1.2 0 2 .5 2 .5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M12 3 4 6v6c0 4.5 3.5 7.5 8 9 4.5-1.5 8-4.5 8-9V6l-8-3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "speech":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden>
          <path
            d="M5 5h14v10H9l-4 4V5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 10h7M8.5 7.5h4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
