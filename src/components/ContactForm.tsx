"use client";

import { useState, type FormEvent } from "react";
import PremiumButton from "./PremiumButton";

const SERVICE_OPTIONS = [
  "Asset Progression",
  "Property Investment",
  "First-Time Buyer",
  "Seller Representation",
  "Portfolio Review",
] as const;

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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
          Thank You
        </h3>
        <p className="text-on-surface-variant font-body">
          Your message has been received. We will be in touch shortly.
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
          htmlFor="cf-name"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Name
        </label>
        <input
          id="cf-name"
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
          htmlFor="cf-email"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Email
        </label>
        <input
          id="cf-email"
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
          htmlFor="cf-phone"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Phone
        </label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+65 9123 4567"
          className={inputClasses}
        />
      </div>

      {/* Service */}
      <div>
        <label
          htmlFor="cf-service"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Service
        </label>
        <select
          id="cf-service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className={selectClasses}
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="cf-message"
          className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-2"
        >
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your property goals..."
          className={`${inputClasses} resize-y`}
        />
      </div>

      {/* Submit */}
      <PremiumButton variant="primary" size="lg" className="w-full">
        Send Message
      </PremiumButton>
    </form>
  );
}
