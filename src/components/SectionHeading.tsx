interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  accentLine?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  alignment = "center",
  accentLine = false,
}: SectionHeadingProps) {
  const alignClass = alignment === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClass} mb-12`}>
      {accentLine && (
        <div className="w-12 h-1 bg-gold-500 rounded-full mb-6" />
      )}
      <h2 className="font-heading text-navy-900">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-lg text-charcoal/70 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
