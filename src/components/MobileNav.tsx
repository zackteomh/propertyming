"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/data/navigation";
import PremiumButton from "@/components/PremiumButton";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
  exit: { opacity: 0 },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.4, 0, 1] as const },
  },
};

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-nav-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-white/95 backdrop-blur-[24px]"
        >
          <div className="flex h-full flex-col">
            {/* Header with close button */}
            <div className="flex items-center justify-between px-5 py-5">
              <Link
                href="/"
                onClick={onClose}
                className="font-heading text-[1.4rem] font-bold tracking-tight text-on-surface"
              >
                PropertyMing
              </Link>

              <button
                onClick={onClose}
                className="flex items-center justify-center w-10 h-10 rounded-lg text-on-surface opacity-80 hover:opacity-100 transition-opacity duration-200"
                aria-label="Close menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Nav items with stagger */}
            <motion.nav
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex-1 overflow-y-auto px-5 py-8"
            >
              <ul className="space-y-2">
                {navItems.map((item) => {
                  if (item.children) {
                    return (
                      <motion.li key={item.label} variants={itemVariants}>
                        <button
                          onClick={() => setServicesExpanded(!servicesExpanded)}
                          className="flex w-full items-center justify-between py-3 text-[1.5rem] font-heading font-semibold text-on-surface"
                        >
                          <span>{item.label}</span>
                          <svg
                            className={`w-5 h-5 text-warm-grey transition-transform duration-200 ${
                              servicesExpanded ? "rotate-45" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 4.5v15m7.5-7.5h-15"
                            />
                          </svg>
                        </button>

                        <AnimatePresence>
                          {servicesExpanded && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="ml-4 border-l border-outline-light pl-4 py-1 space-y-1">
                                {item.children.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      onClick={onClose}
                                      className="block py-2 text-[1rem] font-body text-on-surface-variant hover:text-on-surface transition-colors duration-200"
                                    >
                                      {child.label}
                                    </Link>
                                  </li>
                                ))}
                              </div>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li key={item.label} variants={itemVariants}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block py-3 text-[1.5rem] font-heading font-semibold text-on-surface"
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>

            {/* Bottom CTA */}
            <div className="px-5 py-6 space-y-3">
              <PremiumButton
                href="/contact"
                size="lg"
                className="w-full justify-center"
              >
                Book a Consultation
              </PremiumButton>
              <PremiumButton
                href="/cta/free-property-review"
                variant="secondary"
                size="lg"
                className="w-full justify-center"
              >
                Free Property Review
              </PremiumButton>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
