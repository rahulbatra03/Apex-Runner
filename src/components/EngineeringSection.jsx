"use client";

import { motion } from "framer-motion";

export default function EngineeringSection({ opacity, y }) {
  return (
    <motion.section
      style={{ opacity, y }}
      className="fixed inset-0 pointer-events-none flex flex-col justify-center px-8 md:px-24"
      >
      <div className="max-w-md pointer-events-auto bg-black/40 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Crafted with precision.
        </h2>
        <div className="space-y-6 text-white/70 text-lg">
          <p>
            Every stitch, every curve,{" "}
            <span className="text-white font-medium">engineered for performance.</span>
          </p>
          <div className="h-[1px] w-12 bg-blue-500" />
          <p>
            Premium materials deliver strength, flexibility, and durability for the most demanding environments.
          </p>
        </div>
      </div>
    </motion.section>
  );
}