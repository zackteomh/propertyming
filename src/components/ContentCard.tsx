"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface ContentCardProps {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime?: string;
  image: string;
  href: string;
}

export default function ContentCard({
  title,
  excerpt,
  category,
  date,
  readTime,
  image,
  href,
}: ContentCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Link href={href} className="block h-full group">
        <div className="h-full bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] overflow-hidden">
          {/* Image with hover zoom */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Category badge */}
            <span className="text-[12px] font-semibold tracking-[0.1em] uppercase text-gold font-body">
              {category}
            </span>

            <h3 className="font-heading text-[20px] font-semibold text-on-surface mt-2 mb-2 line-clamp-2">
              {title}
            </h3>

            <p className="text-on-surface-variant text-base leading-relaxed font-body mb-4 line-clamp-2">
              {excerpt}
            </p>

            {/* Date and read time */}
            <div className="flex items-center gap-3 text-sm text-warm-grey font-body">
              <time>{date}</time>
              {readTime && (
                <>
                  <span className="w-1 h-1 rounded-full bg-warm-grey/40" />
                  <span>{readTime}</span>
                </>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
