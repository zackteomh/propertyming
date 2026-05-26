import PremiumButton from "./PremiumButton";

interface CTASectionProps {
  title: string;
  subtitle: string;
  primaryCTA: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  variant?: "dark" | "light";
}

export default function CTASection({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  variant = "dark",
}: CTASectionProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={`w-full py-[120px] px-5 lg:px-20 ${
        isDark ? "bg-on-surface" : "bg-ivory-dim"
      }`}
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2
          className={`font-heading text-[32px] leading-tight font-semibold mb-4 ${
            isDark ? "text-white" : "text-on-surface"
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-[18px] leading-relaxed font-body mb-10 max-w-2xl mx-auto ${
            isDark ? "text-white/75" : "text-on-surface-variant"
          }`}
        >
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PremiumButton
            href={primaryCTA.href}
            variant={isDark ? "gold" : "primary"}
            size="lg"
          >
            {primaryCTA.text}
          </PremiumButton>

          {secondaryCTA && (
            <PremiumButton
              href={secondaryCTA.href}
              variant="secondary"
              size="lg"
              className={
                isDark
                  ? "border-white/40 text-white hover:bg-white/10 hover:border-white/60"
                  : ""
              }
            >
              {secondaryCTA.text}
            </PremiumButton>
          )}
        </div>
      </div>
    </section>
  );
}
