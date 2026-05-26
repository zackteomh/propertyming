"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface SuccessStoryCardProps {
  title: string;
  category: string;
  clientSituation: string;
  outcome: string;
  image: string;
  href: string;
  stats?: { label: string; value: string }[];
}

export default function SuccessStoryCard({
  title,
  category,
  clientSituation,
  outcome,
  image,
  href,
  stats,
}: SuccessStoryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Link href={href} className="block h-full">
        <div className="h-full bg-white rounded-xl premium-shadow overflow-hidden">
          {/* Image */}
          <div className="relative h-56 w-full">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Category badge */}
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-700 bg-gold-50 rounded-full mb-3">
              {category}
            </span>

            <h3 className="font-heading text-navy-900 mb-3">{title}</h3>

            <p className="text-sm text-charcoal/60 mb-2">
              <span className="font-semibold text-charcoal/80">Situation:</span>{" "}
              {clientSituation}
            </p>
            <p className="text-sm text-charcoal/60">
              <span className="font-semibold text-charcoal/80">Outcome:</span>{" "}
              {outcome}
            </p>

            {/* Stats row */}
            {stats && stats.length > 0 && (
              <div className="flex gap-6 mt-5 pt-5 border-t border-navy-100">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-lg font-bold text-navy-900 font-heading">
                      {stat.value}
                    </div>
                    <div className="text-xs text-charcoal/50 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
