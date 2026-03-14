"use client";

import { motion } from "framer-motion";

export default function CTASection({ opacity, scale }) {
  return (
    <motion.section 
      style={{ opacity, scale }}
      className="fixed inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-4 z-10"
    >
      <div className="pointer-events-auto flex flex-col items-center bg-background/40 backdrop-blur-md p-12 rounded-3xl border border-white/5">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-glow">
          Step into the future.
        </h2>
        <p className="text-xl text-white/60 mb-10">
          Designed for movement. Built for style.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            Explore the Sneaker
          </button>
          <a href="#specs" className="text-white/60 hover:text-white transition-colors underline-offset-4 hover:underline">
            View full specs
          </a>
        </div>
      </div>
    </motion.section>
  );
}
