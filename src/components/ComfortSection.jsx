"use client";

import { motion } from "framer-motion";

export default function ComfortSection({ opacity, y }) {
  return (
    <motion.section
      style={{ opacity, y, zIndex: 10 }}
      className="fixed inset-0 pointer-events-none flex flex-col justify-end md:justify-center items-end md:items-end pb-16 md:pb-0 px-5 md:px-24 text-right"
    >
      <div className="max-w-sm md:max-w-md pointer-events-auto bg-black/50 backdrop-blur-md p-5 md:p-8 rounded-2xl border border-white/10">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-5 md:mb-8 leading-tight">
          Comfort that <br />moves with you.
        </h2>

        <ul className="space-y-5 md:space-y-8 text-white/70 text-sm md:text-lg">
          <li className="flex flex-col items-end">
            <span className="text-cyan-400 mb-1 text-xs md:text-base">01</span>
            <span className="text-white font-medium text-sm md:text-base">
              Advanced cushioning
            </span>
            <span className="text-xs md:text-base">absorbs every step.</span>
          </li>
          <li className="flex flex-col items-end">
            <span className="text-cyan-400 mb-1 text-xs md:text-base">02</span>
            <span className="text-white font-medium text-sm md:text-base">
              Ergonomic support
            </span>
            <span className="text-xs md:text-base">designed for long wear.</span>
          </li>
          <li className="flex flex-col items-end">
            <span className="text-cyan-400 mb-1 text-xs md:text-base">03</span>
            <span className="text-white font-medium text-sm md:text-base">
              Lightweight build
            </span>
            <span className="text-xs md:text-base">
              providing maximum stability.
            </span>
          </li>
        </ul>
      </div>
    </motion.section>
  );
}
