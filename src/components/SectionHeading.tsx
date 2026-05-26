interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  label?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  alignment = "center",
  label,
}: SectionHeadingProps) {
  const alignClass =
    alignment === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClass} mb-12`}>
      {label && (
        <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-warm-grey font-body mb-4">
          {label}
        </span>
      )}
      <h2 className="font-heading text-[32px] leading-tight font-semibold text-on-surface">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[18px] leading-relaxed font-body text-on-surface-variant max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
