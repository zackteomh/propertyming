"use client";

import { useState, type FormEvent } from "react";
import PremiumButton from "@/components/PremiumButton";

const BUDGET_OPTIONS = [
  "Under S$500K",
  "S$500K--S$1M",
  "S$1M--S$2M",
  "S$2M--S$5M",
  "Above S$5M",
  "Prefer not to say",
] as const;

const PROPERTY_INTEREST_OPTIONS = [
  "Residential",
  "Commercial",
  "Industrial",
  "Mixed/Multiple",
  "Not sure yet",
] as const;

const TIMELINE_OPTIONS = [
  "Ready to invest",
  "1--3 months",
  "3--6 months",
  "6--12 months",
  "Just exploring",
] as const;

interface FormData {
  name: string;
  email: string;
  phone: string;
  budget: string;
  propertyInterest: string;
  timeline: string;
  notes: string;
}

export default function InvestmentCallForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    budget: "",
    propertyInterest: "",
    timeline: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-xl premium-shadow p-10 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-ivory-mid flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-heading text-on-surface mb-2">Call Requested</h3>
        <p className="text-on-surface-variant">
          Thank you for your interest. We will be in touch shortly to schedule
          your investment strategy call.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full px-4 py-3 rounded-lg border border-outline-light bg-white text-on-surface placeholder:text-warm-grey focus:outline-none focus:ring-2 focus:ring-gold focus:border-gold transition-colors duration-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl premium-shadow p-8 md:p-10 space-y-5"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="ic-name"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Name
        </label>
        <input
          id="ic-name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          className={inputClasses}
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="ic-email"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Email
        </label>
        <input
          id="ic-email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={inputClasses}
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="ic-phone"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Phone
        </label>
        <input
          id="ic-phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+65 9123 4567"
          className={inputClasses}
        />
      </div>

      {/* Investment Budget Range */}
      <div>
        <label
          htmlFor="ic-budget"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Investment Budget Range
        </label>
        <select
          id="ic-budget"
          name="budget"
          required
          value={form.budget}
          onChange={handleChange}
          className={inputClasses}
        >
          <option value="" disabled>
            Select budget range
          </option>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Property Interest */}
      <div>
        <label
          htmlFor="ic-propertyInterest"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Property Interest
        </label>
        <select
          id="ic-propertyInterest"
          name="propertyInterest"
          required
          value={form.propertyInterest}
          onChange={handleChange}
          className={inputClasses}
        >
          <option value="" disabled>
            Select property type
          </option>
          {PROPERTY_INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Preferred Timeline */}
      <div>
        <label
          htmlFor="ic-timeline"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Preferred Timeline
        </label>
        <select
          id="ic-timeline"
          name="timeline"
          required
          value={form.timeline}
          onChange={handleChange}
          className={inputClasses}
        >
          <option value="" disabled>
            Select your timeline
          </option>
          {TIMELINE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Additional Notes */}
      <div>
        <label
          htmlFor="ic-notes"
          className="block text-sm font-semibold text-on-surface mb-1.5"
        >
          Additional Notes
        </label>
        <textarea
          id="ic-notes"
          name="notes"
          rows={4}
          value={form.notes}
          onChange={handleChange}
          placeholder="Tell us about your investment goals or any questions you have..."
          className={`${inputClasses} resize-y`}
        />
      </div>

      {/* Submit */}
      <PremiumButton variant="primary" size="lg" className="w-full">
        Book Strategy Call
      </PremiumButton>
    </form>
  );
}
