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

  // HERO: 0 - 12% (fades out completely)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.08, 0.14], [1, 1, 0]);

  // ENGINEERING: 16% - 34%
  const engOpacity = useTransform(scrollYProgress, [0.16, 0.21, 0.29, 0.34], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.16, 0.25, 0.34], [40, 0, -40]);

  // COMFORT: 37% - 55%
  const comfortOpacity = useTransform(scrollYProgress, [0.37, 0.42, 0.50, 0.55], [0, 1, 1, 0]);
  const comfortY = useTransform(scrollYProgress, [0.37, 0.46, 0.55], [40, 0, -40]);

  // PERFORMANCE: 58% - 76%
  const perfOpacity = useTransform(scrollYProgress, [0.58, 0.63, 0.71, 0.76], [0, 1, 1, 0]);
  const perfY = useTransform(scrollYProgress, [0.58, 0.67, 0.76], [40, 0, -40]);

  // CTA: 82% - 100% (starts well after perf is gone)
  const ctaOpacity = useTransform(scrollYProgress, [0.82, 0.90, 1], [0, 1, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.82, 0.90, 1], [0.92, 1, 1]);
  const ctaVisibility = useTransform(scrollYProgress, (v) => v >= 0.80 ? "visible" : "hidden");

  return (
    <main
      ref={containerRef}
      className="relative h-[600vh] bg-background"
      style={{ position: "relative" }}
    >
      <Navbar navOpacity={navOpacity} />

      {/* Canvas background - z-index 0 */}
      <CanvasSequence scrollProgress={scrollYProgress} />

      {/* Hero - z-index 15 */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 15 }}>
        <HeroSection progress={heroOpacity} />
      </div>

      {/* Engineering - z-index 12 */}
      <EngineeringSection opacity={engOpacity} y={engY} />

      {/* Comfort - z-index 12 */}
      <ComfortSection opacity={comfortOpacity} y={comfortY} />

      {/* Performance - z-index 12 */}
      <PerformanceSection opacity={perfOpacity} y={perfY} />

      {/* CTA - z-index 12 */}
      <CTASection opacity={ctaOpacity} scale={ctaScale} visibility={ctaVisibility} />
    </main>
  );
}