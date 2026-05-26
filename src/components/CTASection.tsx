import PremiumButton from "./PremiumButton";

interface CTASectionProps {
  title: string;
  subtitle: string;
  primaryCTA: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  variant?: "gold" | "navy";
}

export default function CTASection({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  variant = "gold",
}: CTASectionProps) {
  const isGold = variant === "gold";

  return (
    <section
      className={`w-full py-20 px-6 ${
        isGold ? "bg-gold-500" : "bg-navy-900"
      }`}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2
          className={`font-heading mb-4 ${
            isGold ? "text-navy-950" : "text-white"
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-lg mb-10 max-w-2xl mx-auto ${
            isGold ? "text-navy-900/80" : "text-white/75"
          }`}
        >
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <PremiumButton
            href={primaryCTA.href}
            variant={isGold ? "secondary" : "primary"}
            size="lg"
          >
            {primaryCTA.text}
          </PremiumButton>

          {secondaryCTA && (
            <PremiumButton
              href={secondaryCTA.href}
              variant="outline"
              size="lg"
              className={isGold ? "" : "border-white/40 text-white hover:bg-white/10 hover:border-white/60"}
            >
              {secondaryCTA.text}
            </PremiumButton>
          )}
        </div>
      </div>
    </section>
  );
}
