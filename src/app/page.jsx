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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // NAVBAR (Fades in slightly after scrolling starts)
  const navOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  // HERO: 0 - 15%
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);

  // ENGINEERING: 15% - 40% (Peak at 27.5%)
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.15, 0.275, 0.4], [50, 0, -50]);

  // COMFORT: 40% - 65% (Peak at 52.5%)
  const comfortOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
  const comfortY = useTransform(scrollYProgress, [0.4, 0.525, 0.65], [50, 0, -50]);

  // PERFORMANCE: 65% - 85% (Peak at 75%)
  const perfOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
  const perfY = useTransform(scrollYProgress, [0.65, 0.75, 0.85], [50, 0, -50]);

  // CTA: 85% - 100%
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.85, 0.9, 1], [0.9, 1, 1]);

  return (
    <main ref={containerRef} className="relative h-[600vh] bg-background">
      <Navbar navOpacity={navOpacity} />
      
      {/* Background fixed layer for sequence */}
      <CanvasSequence scrollProgress={scrollYProgress} />

      {/* Hero overlaid on top initially (since it's not fixed inside itself, wait it is absolute/flex) */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <HeroSection progress={heroOpacity} />
      </div>

      <EngineeringSection opacity={engOpacity} y={engY} />
      <ComfortSection opacity={comfortOpacity} y={comfortY} />
      <PerformanceSection opacity={perfOpacity} y={perfY} />
      <CTASection opacity={ctaOpacity} scale={ctaScale} />

    </main>
  );
}
