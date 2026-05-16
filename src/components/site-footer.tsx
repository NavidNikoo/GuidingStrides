import Link from "next/link";
import { Logo } from "@/components/logo";
import { footerNav, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-sage-100 bg-gradient-to-b from-cream-50 to-sage-50/60">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-mint-200/40 blur-3xl" />
      <div className="container relative grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-ink-600">
            {siteConfig.description}
          </p>
          <div className="mt-6 space-y-2 text-sm text-ink-700">
            <p>
              <a href={siteConfig.phoneHref} className="hover:text-teal-700">
                {siteConfig.phone}
              </a>
            </p>
            <p>
              <a href={siteConfig.emailHref} className="hover:text-teal-700">
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>

        {Object.entries(footerNav).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-display text-base font-semibold text-ink-900">
              {title}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-600 transition-colors hover:text-teal-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container relative">
        <div className="divider-gradient" />
        <div className="flex flex-col items-start gap-3 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p className="flex items-center gap-4">
            <Link href="/about" className="hover:text-teal-700">
              Privacy
            </Link>
            <Link href="/about" className="hover:text-teal-700">
              Accessibility
            </Link>
            <Link href="/contact" className="hover:text-teal-700">
              Contact
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
