"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/data/navigation";
import PremiumButton from "@/components/PremiumButton";
import MobileNav from "@/components/MobileNav";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile nav is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleDropdownEnter = () => {
    if (dropdownTimeout.current) {
      clearTimeout(dropdownTimeout.current);
      dropdownTimeout.current = null;
    }
    setDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_3px_rgba(15,23,41,0.08)]"
            : "bg-white border-b border-navy-100/60"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-0 group">
              <span className="font-heading text-[1.4rem] font-bold tracking-tight text-navy-900">
                Property
              </span>
              <span className="font-heading text-[1.4rem] font-bold tracking-tight text-navy-900">
                Ming
              </span>
              <span className="ml-0.5 inline-block h-[7px] w-[7px] rounded-full bg-gold-500 group-hover:bg-gold-400 transition-colors duration-200 translate-y-[2px]" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                if (item.children) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={handleDropdownEnter}
                      onMouseLeave={handleDropdownLeave}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center gap-1 px-4 py-2 text-[0.925rem] font-medium text-navy-700 hover:text-navy-900 transition-colors duration-200 rounded-lg hover:bg-navy-50/60"
                      >
                        {item.label}
                        <svg
                          className={`w-3.5 h-3.5 text-navy-400 transition-transform duration-200 ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                          />
                        </svg>
                      </Link>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{
                              duration: 0.2,
                              ease: [0.23, 1, 0.32, 1],
                            }}
                            className="absolute left-1/2 -translate-x-1/2 top-full pt-2"
                          >
                            <div className="w-[260px] rounded-xl bg-white premium-shadow border border-navy-100/40 p-2">
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className="group/item flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.9rem] text-navy-700 hover:text-navy-900 hover:bg-cream transition-all duration-200"
                                >
                                  <span className="h-5 w-[3px] rounded-full bg-transparent group-hover/item:bg-gold-500 transition-colors duration-200 shrink-0" />
                                  <span className="font-medium">
                                    {child.label}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="px-4 py-2 text-[0.925rem] font-medium text-navy-700 hover:text-navy-900 transition-colors duration-200 rounded-lg hover:bg-navy-50/60"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:block">
                <PremiumButton href="/contact" size="sm">
                  Book a Consultation
                </PremiumButton>
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-navy-700 hover:bg-navy-50 transition-colors duration-200"
                aria-label="Open menu"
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
                    d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
