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
        <div className="h-full bg-white rounded-xl premium-shadow overflow-hidden">
          {/* Image with hover zoom */}
          <div className="relative h-52 w-full overflow-hidden">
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
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-700 bg-gold-50 rounded-full mb-3">
              {category}
            </span>

            <h3 className="font-heading text-navy-900 mb-2 line-clamp-2">
              {title}
            </h3>

            <p className="text-sm text-charcoal/60 mb-4 line-clamp-3 leading-relaxed">
              {excerpt}
            </p>

            {/* Date and read time */}
            <div className="flex items-center gap-3 text-xs text-charcoal/50">
              <time>{date}</time>
              {readTime && (
                <>
                  <span className="w-1 h-1 rounded-full bg-charcoal/30" />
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
