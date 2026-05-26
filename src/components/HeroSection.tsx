"use client";

import AnimatedReveal from "./AnimatedReveal";
import PremiumButton from "./PremiumButton";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaHref,
  backgroundImage,
  overlayOpacity = 0.55,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with parallax-lite effect */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundAttachment: "fixed",
          }}
        />
      )}

      {/* Dark overlay */}
      <div
        className="absolute inset-0 bg-navy-950"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <AnimatedReveal direction="up" duration={0.8}>
          <h1 className="font-heading text-white mb-6 leading-tight">
            {title}
          </h1>
        </AnimatedReveal>

        <AnimatedReveal direction="up" delay={0.2} duration={0.8}>
          <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto font-body leading-relaxed">
            {subtitle}
          </p>
        </AnimatedReveal>

        {ctaText && ctaHref && (
          <AnimatedReveal direction="up" delay={0.4} duration={0.8}>
            <PremiumButton href={ctaHref} size="lg">
              {ctaText}
            </PremiumButton>
          </AnimatedReveal>
        )}
      </div>
    </section>
  );
}
