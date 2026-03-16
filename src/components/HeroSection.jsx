"use client";

import { motion } from "framer-motion";

export default function HeroSection({ progress }) {
  return (
    <motion.section
      style={{ opacity: progress }}
      className="h-screen w-full flex flex-col items-center justify-center text-center px-5 md:px-8"
    >
      <div className="flex flex-col items-center max-w-4xl mx-auto">
        <h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 md:mb-6 leading-[1.05]"
          style={{
            textShadow:
              "0 2px 40px rgba(0,0,0,0.8), 0 0 80px rgba(0,0,0,0.6)",
          }}
        >
          The Future<br className="hidden sm:block" /> of Motion.
        </h1>

        <p
          className="text-base sm:text-lg md:text-2xl text-white/80 mb-6 md:mb-8 max-w-2xl font-light"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,1)" }}
        >
          Precision-crafted performance sneaker.{" "}
          <br className="hidden md:block" />
          Designed for comfort, engineered for movement.
        </p>

        <div className="mt-4 md:mt-8 opacity-60 flex flex-col items-center animate-bounce">
          <span
            className="text-xs tracking-widest uppercase mb-2 text-white"
            style={{ textShadow: "0 2px 10px rgba(0,0,0,1)" }}
          >
            Scroll to explore
          </span>
          <div className="w-[1px] h-8 md:h-10 bg-white/50" />
        </div>
      </div>
    </motion.section>
  );
}
