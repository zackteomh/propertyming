import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import SuccessStoryCard from "@/components/SuccessStoryCard";
import AnimatedReveal from "@/components/AnimatedReveal";
import CTASection from "@/components/CTASection";
import { successStories } from "@/data/success-stories";

export const metadata: Metadata = {
  title: "Success Stories | PropertyMing",
  description:
    "Real outcomes from real clients. See how PropertyMing has helped homeowners and investors navigate Singapore's property market.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative pt-[72px] bg-on-surface overflow-hidden">
        {/* Subtle decorative element */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 container-luxury py-24 md:py-32 text-center">
          <AnimatedReveal direction="up">
            <span className="text-label-sm text-gold mb-6 block">
              Case Studies
            </span>
            <h1 className="font-heading text-white mb-6 leading-tight">
              Client Success Stories
            </h1>
          </AnimatedReveal>

          <AnimatedReveal direction="up" delay={0.2}>
            <p className="text-xl md:text-2xl text-white/75 max-w-2xl mx-auto font-body leading-relaxed">
              Real outcomes from real clients. Every property journey is unique
              — here is how we have helped homeowners and investors achieve
              their goals.
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Stories Grid ─────────────────────────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury">
          <AnimatedReveal>
            <SectionHeading
              title="Our Track Record"
              subtitle="Browse through selected case studies showcasing different property scenarios and strategies."
              label="Results"
            />
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <AnimatedReveal key={story.id} delay={index * 0.12}>
                <SuccessStoryCard
                  title={story.title}
                  category={story.category}
                  clientSituation={story.clientSituation}
                  outcome={story.outcome}
                  image={story.image}
                  href={`/success-stories/${story.slug}`}
                  stats={story.stats.slice(0, 2)}
                />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Disclaimer ───────────────────────────────────────────── */}
      <section className="px-5 lg:px-20 pb-8 bg-ivory-dim">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs text-warm-grey text-center leading-relaxed">
            Results shown are based on specific circumstances. Individual
            outcomes may vary. Past performance is not indicative of future
            results. All figures marked as placeholders are illustrative only.
          </p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <AnimatedReveal>
        <CTASection
          title="Your Success Story Starts Here"
          subtitle="Whether you are a first-time buyer, upgrader, or seasoned investor, let us help you write the next chapter of your property journey."
          primaryCTA={{ text: "Book a Consultation", href: "/contact" }}
          secondaryCTA={{ text: "Explore Services", href: "/services/asset-progression" }}
          variant="dark"
        />
      </AnimatedReveal>

      <Footer />
    </>
  );
}
