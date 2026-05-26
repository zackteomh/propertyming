import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import AnimatedReveal from "@/components/AnimatedReveal";
import CTASection from "@/components/CTASection";
import { insightGuides } from "@/data/insights";

export const metadata: Metadata = {
  title: "Property Insights | PropertyMing",
  description:
    "Educational guides and in-depth insights on Singapore property topics — from CPF usage and stamp duties to loan limits and rental yield analysis.",
};

export default function InsightsPage() {
  const [featuredGuide, ...remainingGuides] = insightGuides;

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative py-24 md:py-32 px-6 bg-navy-900 overflow-hidden">
        {/* Decorative blurs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimatedReveal direction="up" duration={0.8}>
            <div className="w-12 h-1 bg-gold-500 rounded-full mx-auto mb-6" />
            <h1 className="font-heading text-white mb-6 leading-tight">
              Singapore Property Insights
            </h1>
          </AnimatedReveal>

          <AnimatedReveal direction="up" delay={0.2} duration={0.8}>
            <p className="text-xl md:text-2xl text-white/75 max-w-2xl mx-auto font-body leading-relaxed">
              In-depth educational guides to help you understand the key
              concepts, regulations, and strategies behind property decisions in
              Singapore.
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Featured Guide ───────────────────────────────────────── */}
      <section className="py-20 md:py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <AnimatedReveal>
            <SectionHeading
              title="Featured Guide"
              subtitle="Start here for one of our most comprehensive resources."
              accentLine
            />
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <Link
              href={`/insights/${featuredGuide.slug}`}
              className="block group"
            >
              <div className="bg-white rounded-2xl premium-shadow overflow-hidden md:flex">
                {/* Icon area */}
                <div className="bg-navy-900 flex items-center justify-center p-12 md:p-16 md:w-1/3">
                  <span className="text-7xl md:text-8xl">{featuredGuide.icon}</span>
                </div>

                {/* Content */}
                <div className="p-8 md:p-12 md:w-2/3 flex flex-col justify-center">
                  <span className="inline-block self-start px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-700 bg-gold-50 rounded-full mb-4">
                    Featured
                  </span>

                  <h3 className="font-heading text-navy-900 mb-4 group-hover:text-gold-600 transition-colors duration-200">
                    {featuredGuide.title}
                  </h3>

                  <p className="text-charcoal/70 leading-relaxed mb-6 max-w-xl">
                    {featuredGuide.description}
                  </p>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredGuide.topics.slice(0, 4).map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 text-xs bg-navy-50 text-navy-600 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                    {featuredGuide.topics.length > 4 && (
                      <span className="px-3 py-1 text-xs bg-navy-50 text-navy-400 rounded-full">
                        +{featuredGuide.topics.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm text-charcoal/50">
                      {featuredGuide.readTime}
                    </span>
                    <span className="text-sm font-semibold text-gold-600 group-hover:text-gold-500 transition-colors duration-200">
                      Read Guide &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── All Guides Grid ──────────────────────────────────────── */}
      <section className="py-20 md:py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedReveal>
            <SectionHeading
              title="All Guides"
              subtitle="Explore our full library of property education resources."
              accentLine
            />
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remainingGuides.map((guide, index) => (
              <AnimatedReveal key={guide.id} delay={index * 0.1}>
                <Link
                  href={`/insights/${guide.slug}`}
                  className="block h-full group"
                >
                  <div className="h-full bg-cream rounded-xl premium-shadow overflow-hidden flex flex-col transition-transform duration-200 group-hover:-translate-y-1">
                    {/* Icon header */}
                    <div className="bg-navy-900 flex items-center justify-center py-10">
                      <span className="text-5xl">{guide.icon}</span>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-heading text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-200 !text-lg">
                        {guide.title}
                      </h3>

                      <p className="text-sm text-charcoal/60 leading-relaxed mb-5 flex-1">
                        {guide.description}
                      </p>

                      {/* Topics */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {guide.topics.slice(0, 3).map((topic) => (
                          <span
                            key={topic}
                            className="px-2.5 py-0.5 text-[11px] bg-navy-50 text-navy-600 rounded-full"
                          >
                            {topic}
                          </span>
                        ))}
                        {guide.topics.length > 3 && (
                          <span className="px-2.5 py-0.5 text-[11px] bg-navy-50 text-navy-400 rounded-full">
                            +{guide.topics.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-navy-100">
                        <span className="text-xs text-charcoal/50">
                          {guide.readTime}
                        </span>
                        <span className="text-sm font-semibold text-gold-600 group-hover:text-gold-500 transition-colors duration-200">
                          Read Guide &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Education Matters ─────────────────────────────────── */}
      <section className="py-20 md:py-24 px-6 bg-cream">
        <div className="max-w-4xl mx-auto">
          <AnimatedReveal>
            <div className="text-center mb-12">
              <div className="w-12 h-1 bg-gold-500 rounded-full mx-auto mb-6" />
              <h2 className="font-heading text-navy-900 mb-4">
                Why Education Matters in Property
              </h2>
              <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
                Property is likely the largest financial commitment you will
                make. Understanding the fundamentals helps you avoid costly
                mistakes and seize the right opportunities.
              </p>
            </div>
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatedReveal delay={0.1}>
              <div className="bg-white rounded-xl p-8 premium-shadow text-center">
                <div className="w-14 h-14 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl text-gold-600 font-heading font-bold">1</span>
                </div>
                <h3 className="font-heading text-navy-900 mb-3 !text-lg">
                  Make Informed Decisions
                </h3>
                <p className="text-sm text-charcoal/60 leading-relaxed">
                  Understanding CPF rules, stamp duties, and loan limits ensures
                  you know your true budget and obligations before committing.
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.2}>
              <div className="bg-white rounded-xl p-8 premium-shadow text-center">
                <div className="w-14 h-14 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl text-gold-600 font-heading font-bold">2</span>
                </div>
                <h3 className="font-heading text-navy-900 mb-3 !text-lg">
                  Avoid Costly Mistakes
                </h3>
                <p className="text-sm text-charcoal/60 leading-relaxed">
                  Many property pitfalls stem from misunderstanding regulations
                  or market dynamics. Education is the best insurance against
                  regret.
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={0.3}>
              <div className="bg-white rounded-xl p-8 premium-shadow text-center">
                <div className="w-14 h-14 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl text-gold-600 font-heading font-bold">3</span>
                </div>
                <h3 className="font-heading text-navy-900 mb-3 !text-lg">
                  Plan for the Long Term
                </h3>
                <p className="text-sm text-charcoal/60 leading-relaxed">
                  Property decisions have ripple effects across decades.
                  Knowing how the pieces fit together helps you build a
                  sustainable asset progression strategy.
                </p>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <AnimatedReveal>
        <CTASection
          title="Need Guidance Beyond the Guides?"
          subtitle="Our educational content is a great starting point. For advice tailored to your specific situation, let us have a conversation."
          primaryCTA={{ text: "Book a Consultation", href: "/contact" }}
          secondaryCTA={{
            text: "View Success Stories",
            href: "/success-stories",
          }}
          variant="gold"
        />
      </AnimatedReveal>
    </>
  );
}
