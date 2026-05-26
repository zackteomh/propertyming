"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  image?: string;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function TestimonialCard({
  quote,
  name,
  role,
  image,
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="bg-white/80 backdrop-blur-[20px] border border-white/50 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.04)] p-8 h-full flex flex-col"
    >
      {/* Quote mark */}
      <span className="text-gold font-heading text-6xl leading-none mb-4 select-none">
        &ldquo;
      </span>

      {/* Quote text */}
      <p className="font-body text-lg italic text-on-surface leading-relaxed mb-6 flex-1">
        {quote}
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-outline-light">
        {image ? (
          <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full bg-ivory-mid flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-on-surface-variant font-heading">
              {getInitials(name)}
            </span>
          </div>
        )}
        <div>
          <div className="font-heading font-semibold text-on-surface text-sm">
            {name}
          </div>
          <div className="text-xs text-warm-grey font-body">{role}</div>
        </div>
      </div>
    </motion.div>
  );
}
