"use client";

import { motion } from "framer-motion";

export default function ComfortSection({ opacity, y }) {
  return (
    <motion.section
      style={{ opacity, y }}
      className="fixed inset-0 pointer-events-none flex flex-col justify-center items-end px-8 md:px-24 text-right"
    >
      <div className="max-w-md pointer-events-auto bg-black/40 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
          Comfort that <br />moves with you.
        </h2>

        <ul className="space-y-8 text-white/70 text-lg">
          <li className="flex flex-col items-end">
            <span className="text-cyan-400 mb-1">01</span>
            <span className="text-white font-medium">Advanced cushioning</span>
            <span>absorbs every step.</span>
          </li>
          <li className="flex flex-col items-end">
            <span className="text-cyan-400 mb-1">02</span>
            <span className="text-white font-medium">Ergonomic support</span>
            <span>designed for long wear.</span>
          </li>
          <li className="flex flex-col items-end">
            <span className="text-cyan-400 mb-1">03</span>
            <span className="text-white font-medium">Lightweight build</span>
            <span>providing maximum stability.</span>
          </li>
        </ul>
      </div>
    </motion.section>
  );
}