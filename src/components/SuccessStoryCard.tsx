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
      <Link href={href} className="block h-full group">
        <div className="h-full bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] overflow-hidden">
          {/* Image */}
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Category badge */}
            <span className="absolute top-4 left-4 inline-block bg-ivory-mid text-on-surface rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] font-body">
              {category}
            </span>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="font-heading text-[20px] font-semibold text-on-surface mb-3">
              {title}
            </h3>

            <p className="text-sm text-on-surface-variant leading-relaxed mb-2 line-clamp-2">
              <span className="font-semibold text-on-surface">Situation:</span>{" "}
              {clientSituation}
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2">
              <span className="font-semibold text-on-surface">Outcome:</span>{" "}
              {outcome}
            </p>

            {/* Stats row */}
            {stats && stats.length > 0 && (
              <div className="flex gap-6 mt-5 pt-5 border-t border-outline-light">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-lg font-bold text-gold font-heading">
                      {stat.value}
                    </div>
                    <div className="text-xs text-warm-grey uppercase tracking-[0.05em] font-body">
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
