"use client";

import { motion, useTransform } from "framer-motion";

export default function CTASection({ opacity, scale, visibility }) {
  return (
    <motion.section
      style={{ 
        opacity, 
        scale,
        visibility,
        zIndex: 12,
        pointerEvents: "none"
      }}
      className="fixed inset-0 flex flex-col items-center justify-center text-center px-4"
    >
      <motion.div 
        style={{ pointerEvents: "auto" }}
        className="flex flex-col items-center bg-black/60 backdrop-blur-md p-12 rounded-3xl border border-white/10"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4" 
          style={{ textShadow: "0 0 20px rgba(0, 80, 255, 0.5)" }}>
          Step into the future.
        </h2>
        <p className="text-xl text-white/70 mb-10">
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
      </motion.div>
    </motion.section>
  );
}