"use client";

import { motion } from "framer-motion";

export default function CTASection({ opacity, scale }) {
  return (
    <motion.section
      style={{ opacity, scale, zIndex: 12, pointerEvents: "none" }}
      className="fixed inset-0 flex flex-col items-center justify-center text-center px-5 md:px-8"
    >
      <div
        style={{ pointerEvents: "auto" }}
        className="flex flex-col items-center bg-black/60 backdrop-blur-md p-7 sm:p-10 md:p-12 rounded-2xl md:rounded-3xl border border-white/10 mx-2 md:mx-0 w-full max-w-xs sm:max-w-md md:max-w-2xl"
      >
        <h2
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-3 md:mb-4 leading-tight"
          style={{ textShadow: "0 0 20px rgba(0, 80, 255, 0.5)" }}
        >
          Step into the future.
        </h2>
        <p className="text-sm sm:text-base md:text-xl text-white/70 mb-7 md:mb-10">
          Designed for movement. Built for style.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-6 items-center w-full sm:w-auto">
          <button className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base hover:scale-105 transition-transform active:scale-95 w-full sm:w-auto">
            Explore the Sneaker
          </button>
          <a
            href="#specs"
            className="text-white/60 hover:text-white transition-colors underline-offset-4 hover:underline text-sm md:text-base"
          >
            View full specs
          </a>
        </div>
      </div>
    </motion.section>
  );
}
