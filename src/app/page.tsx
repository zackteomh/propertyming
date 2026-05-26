import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import TestimonialCard from "@/components/TestimonialCard";
import SuccessStoryCard from "@/components/SuccessStoryCard";
import AnimatedReveal from "@/components/AnimatedReveal";
import { servicesData } from "@/data/services";
import { successStories } from "@/data/success-stories";

export const metadata: Metadata = {
  title: "PropertyMing | Strategic Property Guidance in Singapore",
  description:
    "Helping Singapore homeowners and investors navigate the property market with data-driven insights, strategic planning, and personalised guidance.",
};

/* ------------------------------------------------------------------ */
/*  Placeholder stats — illustrative only, not verified figures       */
/* ------------------------------------------------------------------ */
const stats = [
  {
    value: "10+",
    label: "Years Experience", // placeholder
  },
  {
    value: "500+",
    label: "Happy Clients", // placeholder
  },
  {
    value: "S$2B+",
    label: "Portfolio Value", // placeholder
  },
];

/* ------------------------------------------------------------------ */
/*  Placeholder testimonials — replace with real client quotes        */
/* ------------------------------------------------------------------ */
const testimonials = [
  {
    quote:
      "Ming helped us navigate the entire upgrading process from our HDB to a private condo. His market knowledge and attention to detail gave us the confidence to make one of the biggest financial decisions of our lives.",
    name: "David & Sarah L.", // placeholder name
    role: "HDB Upgraders, Bishan", // placeholder
  },
  {
    quote:
      "As a first-time buyer, I felt overwhelmed by the options. Ming broke everything down clearly, from grant eligibility to loan structuring, and helped me find a home within my budget that I truly love.",
    name: "Rachel T.", // placeholder name
    role: "First-Time Buyer, Punggol", // placeholder
  },
  {
    quote:
      "I was looking for a solid investment property with good rental yield. Ming's data-driven approach and deep understanding of district-level trends made the decision much easier. Highly recommended.",
    name: "James K.", // placeholder name
    role: "Property Investor", // placeholder
  },
];

export default function HomePage() {
  const featuredStories = successStories.slice(0, 2);

  return (
    <>
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <HeroSection
        title="Strategic Property Guidance for Singapore"
        subtitle="Helping homeowners and investors navigate Singapore's property market with clarity, data, and personalised strategy."
        ctaText="Get in Touch"
        ctaHref="/contact"
        backgroundImage="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1920&q=80"
      />

      {/* ── Services ─────────────────────────────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury">
          <AnimatedReveal>
            <SectionHeading
              title="Our Services"
              subtitle="Comprehensive property guidance tailored to every stage of your property journey."
              label="What We Do"
            />
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <AnimatedReveal key={service.id} delay={index * 0.1}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  href={`/services/${service.slug}`}
                  features={service.features.slice(0, 3)}
                />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ────────────────────────────────────────── */}
      <section className="section-gap bg-on-surface">
        <div className="container-luxury">
          <AnimatedReveal>
            <div className="text-center mb-16">
              <span className="text-label-sm text-gold mb-4 block">
                Our Track Record
              </span>
              <h2 className="font-heading text-white mb-4">
                Why Choose PropertyMing
              </h2>
              <p className="text-body-lg text-white/70 max-w-2xl mx-auto">
                We combine local market expertise with a client-first approach to
                help you make confident property decisions.
              </p>
            </div>
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <AnimatedReveal key={stat.label} delay={index * 0.15}>
                <div className="text-center p-8 rounded-xl border border-white/10 bg-white/5">
                  {/* placeholder values — not verified */}
                  <div className="text-4xl md:text-5xl font-heading font-bold text-gold mb-3">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-lg">{stat.label}</div>
                </div>
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Success Stories ─────────────────────────────── */}
      <section className="section-gap bg-ivory">
        <div className="container-luxury">
          <AnimatedReveal>
            <SectionHeading
              title="Featured Success Stories"
              subtitle="See how we have helped clients achieve their property goals."
              label="Case Studies"
            />
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredStories.map((story, index) => (
              <AnimatedReveal key={story.id} delay={index * 0.15}>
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

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury">
          <AnimatedReveal>
            <SectionHeading
              title="What Our Clients Say"
              subtitle="Hear from homeowners and investors who trusted us with their property journey."
              label="Testimonials"
            />
          </AnimatedReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* placeholder testimonials — replace with real client feedback */}
            {testimonials.map((testimonial, index) => (
              <AnimatedReveal key={testimonial.name} delay={index * 0.15}>
                <TestimonialCard
                  quote={testimonial.quote}
                  name={testimonial.name}
                  role={testimonial.role}
                />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <AnimatedReveal>
        <CTASection
          title="Ready to Make Your Next Move?"
          subtitle="Whether you are buying your first home, upgrading, or investing, we are here to help you make a well-informed decision."
          primaryCTA={{ text: "Book a Consultation", href: "/contact" }}
          secondaryCTA={{ text: "Explore Services", href: "/services/asset-progression" }}
          variant="dark"
        />
      </AnimatedReveal>

      <Footer />
    </>
  );
}
