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

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-in panel */}
          <motion.div
            key="mobile-nav-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-2xl"
          >
            <div className="flex h-full flex-col">
              {/* Header with close button */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-navy-100/60">
                <Link
                  href="/"
                  onClick={onClose}
                  className="flex items-center gap-0"
                >
                  <span className="font-heading text-[1.3rem] font-bold tracking-tight text-navy-900">
                    Property
                  </span>
                  <span className="font-heading text-[1.3rem] font-bold tracking-tight text-navy-900">
                    Ming
                  </span>
                  <span className="ml-0.5 inline-block h-[6px] w-[6px] rounded-full bg-gold-500 translate-y-[2px]" />
                </Link>

                <button
                  onClick={onClose}
                  className="flex items-center justify-center w-10 h-10 rounded-lg text-navy-600 hover:bg-navy-50 transition-colors duration-200"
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

              {/* Nav items */}
              <nav className="flex-1 overflow-y-auto px-6 py-4">
                <ul className="space-y-1">
                  {navItems.map((item) => {
                    if (item.children) {
                      return (
                        <li key={item.label}>
                          {/* Services accordion trigger */}
                          <button
                            onClick={() => setServicesExpanded(!servicesExpanded)}
                            className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[1rem] font-medium text-navy-800 hover:bg-cream transition-colors duration-200"
                          >
                            <span>{item.label}</span>
                            <svg
                              className={`w-4 h-4 text-navy-400 transition-transform duration-200 ${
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

                          {/* Expandable children */}
                          <AnimatePresence>
                            {servicesExpanded && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="ml-3 border-l-2 border-gold-200 pl-4 py-1 space-y-0.5">
                                  {item.children.map((child) => (
                                    <li key={child.href}>
                                      <Link
                                        href={child.href}
                                        onClick={onClose}
                                        className="block rounded-lg px-3 py-2.5 text-[0.925rem] text-navy-600 hover:text-navy-900 hover:bg-cream transition-colors duration-200"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </div>
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }

                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="block rounded-lg px-3 py-3 text-[1rem] font-medium text-navy-800 hover:bg-cream transition-colors duration-200"
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Bottom CTA */}
              <div className="border-t border-navy-100/60 px-6 py-5">
                <PremiumButton
                  href="/contact"
                  size="md"
                  className="w-full justify-center"
                >
                  Book a Consultation
                </PremiumButton>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
