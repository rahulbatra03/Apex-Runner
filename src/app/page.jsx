"use client";

import { useRef, useState, useEffect } from "react";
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
  const [showCTA, setShowCTA] = useState(false);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const progress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setShowCTA(progress >= 0.79);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.09, 0.14], [1, 1, 0]);

  const engOpacity = useTransform(scrollYProgress, [0.17, 0.22, 0.31, 0.36], [0, 1, 1, 0]);
  const engY = useTransform(scrollYProgress, [0.17, 0.265, 0.36], [40, 0, -40]);

  const comfortOpacity = useTransform(scrollYProgress, [0.40, 0.45, 0.53, 0.58], [0, 1, 1, 0]);
  const comfortY = useTransform(scrollYProgress, [0.40, 0.49, 0.58], [40, 0, -40]);

  const perfOpacity = useTransform(scrollYProgress, [0.62, 0.67, 0.74, 0.78], [0, 1, 1, 0]);
  const perfY = useTransform(scrollYProgress, [0.62, 0.70, 0.78], [40, 0, -40]);

  const ctaOpacity = useTransform(scrollYProgress, [0.82, 0.90, 1], [0, 1, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.82, 0.90, 1], [0.92, 1, 1]);

  return (
    <main ref={containerRef} className="relative h-[600vh] bg-background">
      <Navbar navOpacity={navOpacity} />
      <CanvasSequence scrollProgress={scrollYProgress} />

      {/* HERO - jab CTA aaye toh ye DOM se hatao */}
      {!showCTA && (
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 15 }}>
          <HeroSection progress={heroOpacity} />
        </div>
      )}

      <EngineeringSection opacity={engOpacity} y={engY} />
      <ComfortSection opacity={comfortOpacity} y={comfortY} />
      <PerformanceSection opacity={perfOpacity} y={perfY} />

      {/* CTA - sirf 79%+ pe */}
      {showCTA && <CTASection opacity={ctaOpacity} scale={ctaScale} />}
    </main>
  );
}