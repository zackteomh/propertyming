"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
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
  title,
  image,
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="bg-white rounded-xl premium-shadow p-8 h-full flex flex-col"
    >
      {/* Quote mark */}
      <svg
        className="w-10 h-10 text-gold-400 mb-4 shrink-0"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.288 0-2.46-.7-2.917-1.179zM14.583 17.321C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.288 0-2.46-.7-2.917-1.179z" />
      </svg>

      {/* Quote text */}
      <p className="text-charcoal/80 italic leading-relaxed mb-6 flex-1">
        {quote}
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-navy-100">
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
          <div className="w-12 h-12 rounded-full bg-navy-100 flex items-center justify-center shrink-0">
            <span className="text-sm font-semibold text-navy-700">
              {getInitials(name)}
            </span>
          </div>
        )}
        <div>
          <div className="font-semibold text-navy-900 text-sm">{name}</div>
          <div className="text-xs text-charcoal/50">{title}</div>
        </div>
      </div>
    </motion.div>
  );
}
