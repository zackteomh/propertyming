import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedReveal from "@/components/AnimatedReveal";
import PropertyReviewForm from "@/components/PropertyReviewForm";

export const metadata: Metadata = {
  title: "Free Property Review | PropertyMing",
  description:
    "Get a complimentary property review with market valuation, comparable transactions, and strategic recommendations for your Singapore property.",
};

/* ------------------------------------------------------------------ */
/*  Checklist data                                                     */
/* ------------------------------------------------------------------ */
const reviewIncludes = [
  "Current market valuation estimate",
  "Comparable recent transactions in your area",
  "Potential appreciation or depreciation factors",
  "Rental yield analysis (if applicable)",
  "Strategic recommendations for your situation",
];

const whoIsFor = [
  "Homeowners considering selling",
  "Property owners wanting to understand current value",
  "Investors reviewing portfolio performance",
  "HDB owners approaching MOP",
];

/* placeholder testimonial */
const testimonial = {
  quote:
    "The property review gave me a clear picture of where my home stands in the market. It helped me decide the right time to sell and upgrade.",
  name: "Mei Ling C.", // placeholder name
  title: "Homeowner, Toa Payoh", // placeholder
};

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-green-600 shrink-0 mt-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function FreePropertyReviewPage() {
  return (
    <>
      <Header />

      {/* ── Hero Area ─────────────────────────────────────────────── */}
      <section className="bg-on-surface pt-[72px] py-20">
        <div className="container-luxury max-w-4xl text-center">
          <AnimatedReveal direction="up">
            <span className="text-label-sm text-gold mb-6 block">
              Free Review
            </span>
            <h1 className="font-heading text-white mb-6 leading-tight">
              Get Your Free Property Review
            </h1>
          </AnimatedReveal>
          <AnimatedReveal direction="up" delay={0.15}>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Understand your property&apos;s current market position and potential
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Two-Column Content ────────────────────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — What the review includes */}
          <AnimatedReveal direction="left">
            <div>
              <h2 className="font-heading text-on-surface mb-8">
                What You&apos;ll Receive
              </h2>

              <ul className="space-y-4 mb-12">
                {reviewIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-heading text-on-surface mb-6">
                Who This Is For
              </h3>

              <ul className="space-y-3 mb-10">
                {whoIsFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2.5" />
                    <span className="text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Disclaimer */}
              <p className="text-sm text-warm-grey leading-relaxed max-w-md">
                This review provides general market guidance based on publicly
                available data. It is not a formal property valuation.
              </p>
            </div>
          </AnimatedReveal>

          {/* RIGHT — Form */}
          <AnimatedReveal direction="right" delay={0.15}>
            <PropertyReviewForm />
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Testimonial / Trust Section ───────────────────────────── */}
      <section className="py-20 bg-ivory">
        <div className="container-luxury max-w-3xl text-center">
          <AnimatedReveal>
            {/* placeholder testimonial — replace with real client feedback */}
            <svg
              className="w-10 h-10 text-gold mx-auto mb-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M11.3 2.6C6.1 5.1 3 9.3 3 14.1c0 3.2 2 5.3 4.4 5.3 2.2 0 3.9-1.6 3.9-3.7 0-2-1.5-3.5-3.2-3.5-.4 0-.8.1-1.1.2.6-3.2 3.1-6.4 6.1-8l-.8-1.8zm10.1 0c-5.2 2.5-8.3 6.7-8.3 11.5 0 3.2 2 5.3 4.4 5.3 2.2 0 3.9-1.6 3.9-3.7 0-2-1.5-3.5-3.2-3.5-.4 0-.8.1-1.1.2.6-3.2 3.1-6.4 6.1-8l-.8-1.8z" />
            </svg>
            <blockquote className="text-xl text-on-surface-variant font-body leading-relaxed mb-6 italic">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <p className="font-semibold text-on-surface">{testimonial.name}</p>
            <p className="text-sm text-warm-grey">{testimonial.title}</p>
          </AnimatedReveal>
        </div>
      </section>

      <Footer />
    </>
  );
}
