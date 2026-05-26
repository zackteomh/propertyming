"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PremiumButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantStyles = {
  primary:
    "bg-gold-500 text-navy-950 hover:bg-gold-400 font-semibold",
  secondary:
    "bg-navy-900 text-white hover:bg-navy-800 font-semibold",
  outline:
    "border-2 border-navy-300 text-navy-900 hover:border-navy-500 hover:bg-navy-50 font-semibold",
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
  const baseClasses = `inline-flex items-center justify-center rounded-lg transition-colors duration-200 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const motionProps = {
    whileHover: { y: -2, scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link href={href} className={baseClasses}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      onClick={onClick}
      className={baseClasses}
    >
      {children}
    </motion.button>
  );
}
