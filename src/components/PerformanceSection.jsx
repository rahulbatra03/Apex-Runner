"use client";

import { motion } from "framer-motion";

export default function PerformanceSection({ opacity, y }) {
  return (
    <motion.section 
      style={{ opacity, y }}
      className="fixed inset-0 pointer-events-none flex flex-col justify-center px-8 md:px-24"
    >
      <div className="max-w-md pointer-events-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 mt-32">
          Performance <br className="hidden md:block"/> meets design.
        </h2>
        <div className="space-y-6 text-white/60 text-lg">
          <div className="pl-4 border-l-2 border-accent-primary">
            <p className="text-white font-medium mb-1">High-Traction Outsole</p>
            <p className="text-sm">For confident movement on any surface.</p>
          </div>
          <div className="pl-4 border-l-2 border-accent-primary">
            <p className="text-white font-medium mb-1">Breathable Materials</p>
            <p className="text-sm">All-day comfort with engineered mesh.</p>
          </div>
          <div className="pl-4 border-l-2 border-accent-primary">
            <p className="text-white font-medium mb-1">Precision Layering</p>
            <p className="text-sm">Balancing strength and flexibility seamlessly.</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
