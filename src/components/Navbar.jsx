"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Navbar({ navOpacity }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Overview", href: "#overview" },
    { label: "Design", href: "#design" },
    { label: "Comfort", href: "#comfort" },
    { label: "Technology", href: "#technology" },
    { label: "Specs", href: "#specs" },
  ];

  return (
    <>
      <motion.nav
        style={{ opacity: navOpacity }}
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-5 md:px-16 py-3 md:py-4 bg-black/60 backdrop-blur-md border-b border-white/5"
      >
        {/* Logo */}
        <div className="font-bold text-base md:text-lg tracking-widest text-white/90 select-none">
          APEX
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-white/60">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors active:scale-95">
            Buy Now
          </button>
        </div>

        {/* Mobile: Buy Now + Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <button className="bg-white text-black px-4 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-transform">
            Buy Now
          </button>

          {/* Hamburger button */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-[2px] bg-white/80 rounded transition-all duration-300 origin-center ${
                mobileOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-white/80 rounded transition-all duration-300 ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-white/80 rounded transition-all duration-300 origin-center ${
                mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[52px] left-0 w-full z-40 bg-black/80 backdrop-blur-xl border-b border-white/10 flex flex-col px-6 py-4 gap-4 md:hidden"
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-white/70 hover:text-white text-base font-medium tracking-wide transition-colors py-1"
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
