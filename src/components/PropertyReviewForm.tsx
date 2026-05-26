"use client";

import { useState, type FormEvent } from "react";
import PremiumButton from "./PremiumButton";

const PROPERTY_TYPES = ["HDB", "Condo", "Landed", "Commercial"] as const;

const TIMELINE_OPTIONS = [
  "Immediate",
  "1-3 months",
  "3-6 months",
  "6-12 months",
  "Just exploring",
] as const;

interface FormData {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  location: string;
  timeline: string;
}

export default function PropertyReviewForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    propertyType: "",
    location: "",
    timeline: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-white/80 backdrop-blur-[20px] border border-white/50 shadow-[0_20px_40px_rgba(0,0,0,0.04)] p-10 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-ivory-mid flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gold"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-[20px] font-semibold text-on-surface mb-2">
          Review Requested
        </h3>
        <p className="text-on-surface-variant font-body">
          Thank you for your interest. We will review your property details and
          get back to you shortly.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full bg-transparent border-0 border-b border-outline-light py-3 text-on-surface placeholder:text-warm-grey focus:outline-none focus:border-black transition-colors duration-200 font-body";

  const selectClasses =
    "w-full bg-transparent border-0 border-b border-outline-light py-3 text-on-surface focus:outline-none focus:border-black transition-colors duration-200 font-body appearance-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="pr-name"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Name
        </label>
        <input
          id="pr-name"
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
          htmlFor="pr-email"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Email
        </label>
        <input
          id="pr-email"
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
          htmlFor="pr-phone"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Phone
        </label>
        <input
          id="pr-phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+65 9123 4567"
          className={inputClasses}
        />
      </div>

      {/* Property Type */}
      <div>
        <label
          htmlFor="pr-propertyType"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Property Type
        </label>
        <select
          id="pr-propertyType"
          name="propertyType"
          required
          value={form.propertyType}
          onChange={handleChange}
          className={selectClasses}
        >
          <option value="" disabled>
            Select property type
          </option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div>
        <label
          htmlFor="pr-location"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Location
        </label>
        <input
          id="pr-location"
          name="location"
          type="text"
          required
          value={form.location}
          onChange={handleChange}
          placeholder="e.g. Bishan, Orchard, Tampines"
          className={inputClasses}
        />
      </div>

      {/* Timeline */}
      <div>
        <label
          htmlFor="pr-timeline"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Timeline
        </label>
        <select
          id="pr-timeline"
          name="timeline"
          required
          value={form.timeline}
          onChange={handleChange}
          className={selectClasses}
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

      {/* Submit */}
      <PremiumButton variant="primary" size="lg" className="w-full">
        Request Property Review
      </PremiumButton>
    </form>
  );
}
