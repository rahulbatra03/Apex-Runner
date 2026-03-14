"use client";

import { motion } from "framer-motion";

export default function Navbar({ navOpacity }) {
  return (
    <motion.nav
      style={{ opacity: navOpacity }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 md:px-16 py-4 bg-background/50 backdrop-blur-md border-b border-white/5 transition-colors"
    >
      <div className="font-bold text-lg tracking-widest text-white/90">
        APEX
      </div>
      
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-white/60">
        <a href="#overview" className="hover:text-white transition-colors">Overview</a>
        <a href="#design" className="hover:text-white transition-colors">Design</a>
        <a href="#comfort" className="hover:text-white transition-colors">Comfort</a>
        <a href="#technology" className="hover:text-white transition-colors">Technology</a>
        <a href="#specs" className="hover:text-white transition-colors">Specs</a>
      </div>

      <div>
        <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
          Buy Now
        </button>
      </div>
    </motion.nav>
  );
}
