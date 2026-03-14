"use client";

import { motion } from "framer-motion";

export default function HeroSection({ progress }) {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center text-center px-4 relative">
      <motion.div
        style={{ opacity: progress }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Dark backdrop behind text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="bg-black/50 backdrop-blur-sm px-12 py-10 rounded-3xl border border-white/10 flex flex-col items-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-br from-white to-white/80 bg-clip-text text-transparent">
              The Future of Motion.
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl font-light">
              Precision-crafted performance sneaker. <br className="hidden md:block" />
              Designed for comfort, engineered for movement.
            </p>

            <div className="mt-8 opacity-60 flex flex-col items-center animate-bounce">
              <span className="text-xs tracking-widest uppercase mb-2 text-white">Scroll to explore</span>
              <div className="w-[1px] h-12 bg-white/50" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}