"use client";

import { useState, type FormEvent } from "react";
import PremiumButton from "./PremiumButton";

const SERVICE_OPTIONS = [
  "Asset Progression",
  "Property Investment",
  "First-Time Buyer",
  "Seller Representation",
  "Portfolio Review",
  "Other",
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
      <div className="bg-white rounded-xl premium-shadow p-10 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gold-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-navy-900 mb-2">Thank You</h3>
        <p className="text-charcoal/70">
          Your message has been received. We will be in touch shortly.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full px-4 py-3 rounded-lg border border-navy-100 bg-white text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors duration-200";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl premium-shadow p-8 md:p-10 space-y-5"
    >
      {/* Name */}
      <div>
        <label htmlFor="cf-name" className="block text-sm font-semibold text-navy-900 mb-1.5">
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
        <label htmlFor="cf-email" className="block text-sm font-semibold text-navy-900 mb-1.5">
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
        <label htmlFor="cf-phone" className="block text-sm font-semibold text-navy-900 mb-1.5">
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
        <label htmlFor="cf-service" className="block text-sm font-semibold text-navy-900 mb-1.5">
          Service
        </label>
        <select
          id="cf-service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className={inputClasses}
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
        <label htmlFor="cf-message" className="block text-sm font-semibold text-navy-900 mb-1.5">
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
