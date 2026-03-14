"use client";

import { useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

import CanvasSequence from "@/components/CanvasSequence";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EngineeringSection from "@/components/EngineeringSection";
import ComfortSection from "@/components/ComfortSection";
import PerformanceSection from "@/components/PerformanceSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  const containerRef = useRef(null);
  const [showCTA, setShowCTA] = useState(false);

  const { scrollYProgress } = useScroll();

  // Mount CTA only when scroll > 79%
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowCTA(latest >= 0.79);
  });

  const navOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  // HERO: 0% - 14%
  const heroOpacity = useTransform(scrollYProgress, [0, 0.09, 0.14], [1, 1, 0]);

  // ENGINEERING: 17% - 36%
  const engOpacity = useTransform(scrollYProgress, [0.17, 0.22, 0.31, 0.36], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.17, 0.265, 0.36], [40, 0, -40]);

  // COMFORT: 40% - 58%
  const comfortOpacity = useTransform(scrollYProgress, [0.40, 0.45, 0.53, 0.58], [0, 1, 1, 0]);
  const comfortY = useTransform(scrollYProgress, [0.40, 0.49, 0.58], [40, 0, -40]);

  // PERFORMANCE: 62% - 78%
  const perfOpacity = useTransform(scrollYProgress, [0.62, 0.67, 0.74, 0.78], [0, 1, 1, 0]);
  const perfY = useTransform(scrollYProgress, [0.62, 0.70, 0.78], [40, 0, -40]);

  // CTA: 82% - 100%
  const ctaOpacity = useTransform(scrollYProgress, [0.82, 0.90, 1], [0, 1, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.82, 0.90, 1], [0.92, 1, 1]);

  return (
    <main ref={containerRef} className="relative h-[600vh] bg-background">
      <Navbar navOpacity={navOpacity} />
      <CanvasSequence scrollProgress={scrollYProgress} />

      {/* HERO */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 15 }}>
        <HeroSection progress={heroOpacity} />
      </div>

      {/* SECTIONS */}
      <EngineeringSection opacity={engOpacity} y={engY} />
      <ComfortSection opacity={comfortOpacity} y={comfortY} />
      <PerformanceSection opacity={perfOpacity} y={perfY} />

      {/* CTA - DOM mein tab hi aayega jab scroll 79%+ ho */}
      {showCTA && <CTASection opacity={ctaOpacity} scale={ctaScale} />}
    </main>
  );
}