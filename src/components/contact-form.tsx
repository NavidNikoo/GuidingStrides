"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate a friendly success. Hook up to a real backend later.
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-mint-200 bg-mint-50 p-8 text-center"
      >
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
            <path
              d="m5 12 4 4 10-10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-ink-900">
          Thank you. We've got it.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-600">
          A member of our team will reach out within one business day. We're so
          glad you took this step.
        </p>
      </motion.div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Parent / caregiver name" name="name" required />
        <Field label="Child's first name" name="childName" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-ink-800">
          How can we help?
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {[
            "Schedule a consultation",
            "Verify insurance",
            "Learn about services",
            "Ask a question",
          ].map((opt) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-800 transition-all hover:border-sage-200 hover:bg-sage-50"
            >
              <input
                type="checkbox"
                name="interest"
                value={opt}
                className="h-4 w-4 rounded border-ink-200 text-teal-600 focus:ring-teal-500"
              />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-ink-800"
        >
          Tell us a little about your family
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Anything you'd like us to know. Questions, your child's age, what brings you here..."
          className="w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "btn-primary justify-center",
          status === "submitting" && "opacity-70"
        )}
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
        {status !== "submitting" && <span aria-hidden>→</span>}
      </button>
      <p className="text-xs text-ink-500">
        By submitting, you agree to be contacted by our team. We will never share
        your information.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-ink-800"
      >
        {label}
        {required && <span className="ml-1 text-teal-700">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-2xl border border-ink-100 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
      />
    </div>
  );
}
