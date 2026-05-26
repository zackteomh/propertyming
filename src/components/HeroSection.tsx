"use client";

import AnimatedReveal from "./AnimatedReveal";
import PremiumButton from "./PremiumButton";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCta?: { text: string; href: string };
  backgroundImage?: string;
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaHref,
  secondaryCta,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 lg:px-20 text-center">
        <AnimatedReveal direction="up">
          <h1 className="font-heading text-[42px] md:text-[72px] leading-[1.05] font-bold text-white mb-6 tracking-tight">
            {title}
          </h1>
        </AnimatedReveal>

        <AnimatedReveal direction="up" delay={0.2}>
          <p className="text-[18px] leading-relaxed text-white/80 mb-10 max-w-2xl mx-auto font-body">
            {subtitle}
          </p>
        </AnimatedReveal>

        {(ctaText && ctaHref) || secondaryCta ? (
          <AnimatedReveal direction="up" delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {ctaText && ctaHref && (
                <PremiumButton href={ctaHref} size="lg">
                  {ctaText}
                </PremiumButton>
              )}
              {secondaryCta && (
                <PremiumButton
                  href={secondaryCta.href}
                  variant="secondary"
                  size="lg"
                  className="border-white/50 text-white hover:bg-white/10"
                >
                  {secondaryCta.text}
                </PremiumButton>
              )}
            </div>
          </AnimatedReveal>
        ) : null}
      </div>
    </section>
  );
}
