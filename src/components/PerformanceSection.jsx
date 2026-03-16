"use client";

import { motion } from "framer-motion";

export default function PerformanceSection({ opacity, y }) {
  return (
    <motion.section
      style={{ opacity, y, zIndex: 10 }}
      className="fixed inset-0 pointer-events-none flex flex-col justify-end md:justify-center pb-16 md:pb-0 px-5 md:px-24"
    >
      <div className="max-w-sm md:max-w-md pointer-events-auto bg-black/50 backdrop-blur-md p-5 md:p-8 rounded-2xl border border-white/10 md:mt-32">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-4 md:mb-6 leading-tight">
          Performance <br className="hidden md:block" /> meets design.
        </h2>
        <div className="space-y-4 md:space-y-6 text-white/70 text-sm md:text-lg">
          <div className="pl-3 md:pl-4 border-l-2 border-blue-500">
            <p className="text-white font-medium mb-0.5 text-sm md:text-base">
              High-Traction Outsole
            </p>
            <p className="text-xs md:text-sm">
              For confident movement on any surface.
            </p>
          </div>
          <div className="pl-3 md:pl-4 border-l-2 border-blue-500">
            <p className="text-white font-medium mb-0.5 text-sm md:text-base">
              Breathable Materials
            </p>
            <p className="text-xs md:text-sm">
              All-day comfort with engineered mesh.
            </p>
          </div>
          <div className="pl-3 md:pl-4 border-l-2 border-blue-500">
            <p className="text-white font-medium mb-0.5 text-sm md:text-base">
              Precision Layering
            </p>
            <p className="text-xs md:text-sm">
              Balancing strength and flexibility seamlessly.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
