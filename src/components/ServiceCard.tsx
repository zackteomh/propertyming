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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Link href={href} className="block h-full">
        <div className="h-full bg-white rounded-xl premium-shadow border-t-4 border-gold-500 p-8 transition-colors duration-200">
          <span className="text-4xl block mb-4" role="img">
            {icon}
          </span>
          <h3 className="font-heading text-navy-900 mb-3">{title}</h3>
          <p className="text-charcoal/70 mb-5 leading-relaxed">{description}</p>

          {features && features.length > 0 && (
            <ul className="space-y-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-charcoal/70"
                >
                  <svg
                    className="w-4 h-4 text-gold-500 mt-0.5 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
