"use client";

import Link from "next/link";

interface PremiumButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "gold";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantStyles = {
  primary: "bg-black text-white hover:scale-[1.02]",
  secondary:
    "bg-transparent border border-outline-light text-on-surface hover:scale-[1.02]",
  gold: "bg-gold text-black hover:scale-[1.02]",
} as const;

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
} as const;

export default function PremiumButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
}: PremiumButtonProps) {
  const baseClasses = `inline-flex items-center justify-center rounded-lg font-heading font-medium tracking-tight transition-transform duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses} type="submit">
      {children}
    </button>
  );
}
