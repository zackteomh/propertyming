import type { Metadata } from "next";
import AnimatedReveal from "@/components/AnimatedReveal";
import InvestmentCallForm from "./InvestmentCallForm";

export const metadata: Metadata = {
  title: "Investment Strategy Call | PropertyMing",
  description:
    "Book a complimentary 30-minute investment strategy call to discuss your property investment approach with an experienced consultant.",
};

/* ------------------------------------------------------------------ */
/*  Content data                                                       */
/* ------------------------------------------------------------------ */
const agenda = [
  {
    number: 1,
    title: "Current Market Landscape",
    description: "Overview of Singapore property market conditions",
  },
  {
    number: 2,
    title: "Investment Goals Alignment",
    description: "Understanding your timeline, budget, and objectives",
  },
  {
    number: 3,
    title: "Opportunity Identification",
    description: "Potential areas and property types to consider",
  },
  {
    number: 4,
    title: "Risk Assessment",
    description: "Factors that could affect your investment",
  },
  {
    number: 5,
    title: "Next Steps",
    description: "Clear action plan tailored to your situation",
  },
];

const sessionDetails = [
  { label: "Duration", value: "30 minutes" },
  { label: "Format", value: "Phone or Video Call" },
  { label: "Cost", value: "Complimentary" },
  { label: "Availability", value: "Weekdays & Saturday mornings" },
];

export default function InvestmentStrategyCallPage() {
  return (
    <>
      {/* ── Hero Area ─────────────────────────────────────────────── */}
      <section className="bg-navy-900 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedReveal direction="up" duration={0.8}>
            <div className="w-12 h-1 bg-gold-500 rounded-full mx-auto mb-6" />
            <h1 className="font-heading text-white mb-6 leading-tight">
              Book Your Investment Strategy Call
            </h1>
          </AnimatedReveal>
          <AnimatedReveal direction="up" delay={0.15} duration={0.8}>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Discuss your property investment approach with an experienced
              consultant
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Two-Column Content ────────────────────────────────────── */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — What to expect */}
          <AnimatedReveal direction="left">
            <div>
              <h2 className="font-heading text-navy-900 mb-8">
                What We&apos;ll Cover
              </h2>

              {/* Numbered agenda list */}
              <ol className="space-y-6 mb-12">
                {agenda.map((item) => (
                  <li key={item.number} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                      {item.number}
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">
                        {item.title}
                      </p>
                      <p className="text-charcoal/70 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Session Details box */}
              <div className="rounded-xl bg-gold-50 p-6 mb-8">
                <h3 className="font-heading text-navy-900 mb-4">
                  Session Details
                </h3>
                <dl className="grid grid-cols-2 gap-y-3 gap-x-6">
                  {sessionDetails.map((detail) => (
                    <div key={detail.label}>
                      <dt className="text-sm text-charcoal/50">
                        {detail.label}
                      </dt>
                      <dd className="font-semibold text-navy-900">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Prominent Disclaimer */}
              <div className="border-l-4 border-gold-500 bg-gold-50 p-4 rounded-r-lg">
                <p className="text-sm text-charcoal/70 leading-relaxed">
                  <strong className="text-navy-900">
                    Important Disclaimer:
                  </strong>{" "}
                  This session provides general property guidance based on market
                  knowledge and experience. It does not constitute financial,
                  legal, or investment advice. Property values can fluctuate.
                  Always consult qualified professionals for formal advice.
                </p>
              </div>
            </div>
          </AnimatedReveal>

          {/* RIGHT — Form */}
          <AnimatedReveal direction="right" delay={0.15}>
            <InvestmentCallForm />
          </AnimatedReveal>
        </div>
      </section>
    </>
  );
}
