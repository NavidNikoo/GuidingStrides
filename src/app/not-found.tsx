import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24">
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">404 · Page not found</p>
          <h1 className="text-display-xl text-balance">
            This page took a quiet detour.
          </h1>
          <p className="mt-5 text-lg text-ink-600">
            The page you're looking for has moved or doesn't exist. Let's get you
            back to somewhere helpful.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              Back to Home
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
