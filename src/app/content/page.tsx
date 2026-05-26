"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContentCard from "@/components/ContentCard";
import AnimatedReveal from "@/components/AnimatedReveal";
import CTASection from "@/components/CTASection";
import { contentItems } from "@/data/content";
import type { ContentItem } from "@/data/content";

/* ── Filter categories ────────────────────────────────────────────── */

const categories = [
  "All",
  "Videos",
  "Articles",
  "Market Updates",
  "Property Guides",
  "Shorts",
] as const;

type CategoryFilter = (typeof categories)[number];

export default function ContentHubPage() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All");

  const filteredItems: ContentItem[] =
    activeFilter === "All"
      ? contentItems
      : contentItems.filter((item) => item.category === activeFilter);

  return (
    <>
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative pt-[72px] bg-on-surface overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

        <div className="relative z-10 container-luxury py-24 md:py-32 text-center">
          <AnimatedReveal direction="up">
            <span className="text-label-sm text-gold mb-6 block">
              Resources
            </span>
            <h1 className="font-heading text-white mb-6 leading-tight">
              Content Hub
            </h1>
          </AnimatedReveal>

          <AnimatedReveal direction="up" delay={0.2}>
            <p className="text-xl md:text-2xl text-white/75 max-w-2xl mx-auto font-body leading-relaxed">
              Property insights, market updates, and educational content to help
              you make informed decisions.
            </p>
          </AnimatedReveal>
        </div>
      </section>

      {/* ── Filter Tabs + Grid ───────────────────────────────────── */}
      <section className="section-gap bg-ivory-dim">
        <div className="container-luxury">
          {/* Filter pills */}
          <AnimatedReveal>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                    activeFilter === cat
                      ? "bg-gold text-black"
                      : "bg-ivory-mid text-on-surface-variant hover:bg-ivory-high"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedReveal>

          {/* Content grid */}
          <AnimatePresence mode="wait">
            {filteredItems.length > 0 ? (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                  >
                    <ContentCard
                      title={item.title}
                      excerpt={item.excerpt}
                      category={item.category}
                      date={item.date}
                      readTime={item.readTime}
                      image={item.image}
                      href={`/content/${item.slug}`}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <div className="text-5xl mb-4">&#x1F50D;</div>
                <h3 className="font-heading text-on-surface mb-2">
                  No content found
                </h3>
                <p className="text-on-surface-variant max-w-md mx-auto">
                  There is no content matching the &ldquo;{activeFilter}&rdquo;
                  filter at the moment. Try selecting a different category.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <AnimatedReveal>
        <CTASection
          title="Want Personalised Advice?"
          subtitle="Our content is a great starting point, but every property journey is unique. Get tailored guidance for your specific situation."
          primaryCTA={{ text: "Book a Consultation", href: "/contact" }}
          secondaryCTA={{ text: "View Success Stories", href: "/success-stories" }}
          variant="dark"
        />
      </AnimatedReveal>

      <Footer />
    </>
  );
}
