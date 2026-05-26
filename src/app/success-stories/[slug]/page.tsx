import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import AnimatedReveal from "@/components/AnimatedReveal";
import PremiumButton from "@/components/PremiumButton";
import CTASection from "@/components/CTASection";
import { successStories } from "@/data/success-stories";

/* ── Static params ────────────────────────────────────────────────── */

export function generateStaticParams() {
  return successStories.map((story) => ({ slug: story.slug }));
}

/* ── Dynamic metadata ─────────────────────────────────────────────── */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = successStories.find((s) => s.slug === slug);
  if (!story) return { title: "Story Not Found | PropertyMing" };
  return {
    title: `${story.title} | PropertyMing`,
    description: story.clientSituation.slice(0, 160),
  };
}

/* ── Page ──────────────────────────────────────────────────────────── */

export default async function SuccessStoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = successStories.find((s) => s.slug === slug);

  if (!story) notFound();

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 px-6 bg-navy-900 overflow-hidden">
        {/* Decorative blurs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimatedReveal direction="up" duration={0.8}>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300 bg-gold-500/10 border border-gold-500/20 rounded-full mb-6">
              {story.category}
            </span>
            <h1 className="font-heading text-white mb-6 leading-tight">
              {story.title}
            </h1>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Hero Image ──────────────────────────────────────────── */}
      <div className="relative w-full h-64 md:h-96 -mt-1">
        <Image
          src={story.image}
          alt={story.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/30 to-transparent" />
      </div>

      {/* ── Content ─────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 bg-cream">
        <div className="max-w-4xl mx-auto">
          {/* Stats bar */}
          <AnimatedReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 p-8 bg-white rounded-2xl premium-shadow">
              {story.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-navy-900">
                    {stat.value}
                  </div>
                  <div className="text-xs text-charcoal/50 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedReveal>

          {/* Client Situation */}
          <AnimatedReveal delay={0.1}>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center text-sm">
                  1
                </div>
                <h2 className="font-heading text-navy-900 !text-xl md:!text-2xl">
                  Client Situation
                </h2>
              </div>
              <p className="text-charcoal/70 leading-relaxed pl-11">
                {story.clientSituation}
              </p>
            </div>
          </AnimatedReveal>

          {/* The Challenge */}
          <AnimatedReveal delay={0.15}>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center text-sm">
                  2
                </div>
                <h2 className="font-heading text-navy-900 !text-xl md:!text-2xl">
                  The Challenge
                </h2>
              </div>
              <p className="text-charcoal/70 leading-relaxed pl-11">
                {story.challenge}
              </p>
            </div>
          </AnimatedReveal>

          {/* Our Strategy */}
          <AnimatedReveal delay={0.2}>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-navy-100 flex items-center justify-center text-sm">
                  3
                </div>
                <h2 className="font-heading text-navy-900 !text-xl md:!text-2xl">
                  Our Strategy
                </h2>
              </div>
              <p className="text-charcoal/70 leading-relaxed pl-11">
                {story.strategy}
              </p>
            </div>
          </AnimatedReveal>

          {/* The Outcome */}
          <AnimatedReveal delay={0.25}>
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gold-100 flex items-center justify-center text-sm text-gold-700 font-semibold">
                  4
                </div>
                <h2 className="font-heading text-navy-900 !text-xl md:!text-2xl">
                  The Outcome
                </h2>
              </div>
              <p className="text-charcoal/70 leading-relaxed pl-11">
                {story.outcome}
              </p>
            </div>
          </AnimatedReveal>

          {/* Key Lesson - highlighted */}
          <AnimatedReveal delay={0.3}>
            <div className="bg-gold-50 border border-gold-200 rounded-2xl p-8 md:p-10 mb-12">
              <h3 className="font-heading text-navy-900 mb-4 flex items-center gap-3">
                <span className="text-2xl">&#x1F4A1;</span>
                Key Lesson
              </h3>
              <p className="text-charcoal/80 leading-relaxed text-lg">
                {story.lesson}
              </p>
            </div>
          </AnimatedReveal>

          {/* Disclaimer */}
          <p className="text-xs text-charcoal/40 leading-relaxed mb-12">
            Results shown are based on specific circumstances. Individual
            outcomes may vary. All figures marked as placeholders are
            illustrative only and do not represent guaranteed outcomes.
          </p>

          {/* Back link */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <PremiumButton href="/success-stories" variant="outline" size="md">
              View All Success Stories
            </PremiumButton>
            <PremiumButton href="/contact" variant="primary" size="md">
              Discuss Your Property Goals
            </PremiumButton>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <AnimatedReveal>
        <CTASection
          title="Ready to Write Your Own Success Story?"
          subtitle="Get in touch for a no-obligation consultation. We will help you explore your options and map out a clear plan."
          primaryCTA={{ text: "Book a Consultation", href: "/contact" }}
          variant="navy"
        />
      </AnimatedReveal>
    </>
  );
}
