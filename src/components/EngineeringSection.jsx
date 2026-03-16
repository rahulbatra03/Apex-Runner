"use client";

import { motion } from "framer-motion";

export default function EngineeringSection({ opacity, y }) {
  return (
    <motion.section
      style={{ opacity, y, zIndex: 10 }}
      className="fixed inset-0 pointer-events-none flex flex-col justify-end md:justify-center pb-16 md:pb-0 px-5 md:px-24"
    >
      <div className="max-w-sm md:max-w-md pointer-events-auto bg-black/50 backdrop-blur-md p-5 md:p-8 rounded-2xl border border-white/10">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-4 md:mb-6 leading-tight">
          Crafted with precision.
        </h2>
        <div className="space-y-4 md:space-y-6 text-white/70 text-sm md:text-lg">
          <p>
            Every stitch, every curve,{" "}
            <span className="text-white font-medium">
              engineered for performance.
            </span>
          </p>
          <div className="h-[1px] w-10 bg-blue-500" />
          <p>
            Premium materials deliver strength, flexibility, and durability for
            the most demanding environments.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
