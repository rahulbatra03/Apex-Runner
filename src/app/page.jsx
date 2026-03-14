"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";

import CanvasSequence from "@/components/CanvasSequence";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EngineeringSection from "@/components/EngineeringSection";
import ComfortSection from "@/components/ComfortSection";
import PerformanceSection from "@/components/PerformanceSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll();

  // NAVBAR
  const navOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  // HERO: 0 - 15% (fades out completely before eng appears)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.10, 0.15], [1, 1, 0]);

  // ENGINEERING: 18% - 38%
  const engOpacity = useTransform(scrollYProgress, [0.18, 0.23, 0.33, 0.38], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.18, 0.28, 0.38], [40, 0, -40]);

  // COMFORT: 42% - 60%
  const comfortOpacity = useTransform(scrollYProgress, [0.42, 0.47, 0.55, 0.60], [0, 1, 1, 0]);
  const comfortY = useTransform(scrollYProgress, [0.42, 0.51, 0.60], [40, 0, -40]);

  // PERFORMANCE: 64% - 80%
  const perfOpacity = useTransform(scrollYProgress, [0.64, 0.69, 0.75, 0.80], [0, 1, 1, 0]);
  const perfY = useTransform(scrollYProgress, [0.64, 0.72, 0.80], [40, 0, -40]);

  // CTA: 85% - 100% (starts only after perf gone)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.92, 1], [0, 1, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.85, 0.92, 1], [0.92, 1, 1]);

  return (
    <main
      ref={containerRef}
      className="relative h-[600vh] bg-background"
      style={{ position: "relative" }}
    >
      <Navbar navOpacity={navOpacity} />

      {/* Canvas background - z-index 0 */}
      <CanvasSequence scrollProgress={scrollYProgress} />

      {/* Hero - z-index 10 */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 10 }}>
        <HeroSection progress={heroOpacity} />
      </div>

      {/* Engineering - z-index 10 */}
      <div style={{ zIndex: 10, position: "relative" }}>
        <EngineeringSection opacity={engOpacity} y={engY} />
      </div>

      {/* Comfort - z-index 10 */}
      <div style={{ zIndex: 10, position: "relative" }}>
        <ComfortSection opacity={comfortOpacity} y={comfortY} />
      </div>

      {/* Performance - z-index 10 */}
      <div style={{ zIndex: 10, position: "relative" }}>
        <PerformanceSection opacity={perfOpacity} y={perfY} />
      </div>

      {/* CTA - z-index 20 (highest) */}
      <div style={{ zIndex: 20, position: "relative" }}>
        <CTASection opacity={ctaOpacity} scale={ctaScale} />
      </div>
    </main>
  );
}