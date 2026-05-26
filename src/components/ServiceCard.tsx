"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  features?: string[];
}

export default function ServiceCard({
  icon,
  title,
  description,
  href,
  features,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Link href={href} className="block h-full">
        <div className="h-full bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] p-8 transition-shadow duration-300">
          {/* Icon */}
          <div className="w-12 h-12 rounded-full bg-ivory-mid flex items-center justify-center mb-5">
            <span className="text-2xl" role="img">
              {icon}
            </span>
          </div>

          <h3 className="font-heading text-[20px] font-semibold text-on-surface mb-3">
            {title}
          </h3>
          <p className="text-on-surface-variant text-base leading-relaxed font-body mb-5">
            {description}
          </p>

          {features && features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {features.map((feature) => (
                <span
                  key={feature}
                  className="inline-block bg-ivory-mid text-on-surface rounded-full px-3 py-1 text-xs font-body"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
