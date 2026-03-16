"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useMotionValueEvent } from "framer-motion";

export default function CanvasSequence({ scrollProgress }) {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [loaded, setLoaded] = useState(false);
  const rafRef = useRef(null);
  const currentFrameRef = useRef(0);
  const frameCount = 240;

  // Ek baar canvas size set karo aur resize pe update karo
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Resize ke baad current frame re-render karo
    drawFrame(currentFrameRef.current);
  }, []);

  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    const images = imagesRef.current;
    if (!canvas || !images[index]) return;

    const img = images[index];
    if (!img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = w / h;

    let drawW, drawH, drawX, drawY;

    if (canvasAspect > imgAspect) {
      drawW = w;
      drawH = w / imgAspect;
      drawX = 0;
      drawY = (h - drawH) / 2;
    } else {
      drawH = h;
      drawW = h * imgAspect;
      drawX = (w - drawW) / 2;
      drawY = 0;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  useEffect(() => {
    // Canvas size set karo
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    let loadCount = 0;
    const loadedImages = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Preload hint browser ko
      img.decoding = "async";
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/ezgif-frame-${frameNum}.jpg`;

      img.onload = () => {
        loadCount++;
        if (loadCount === 1) {
          setLoaded(true);
          drawFrame(0);
        }
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;

    // Resize listener
    window.addEventListener("resize", resizeCanvas, { passive: true });
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame, resizeCanvas]);

  // Scroll change pe RAF se throttle karo — ek hi pending frame
  useMotionValueEvent(scrollProgress, "change", (latest) => {
    if (!loaded) return;

    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );

    // Agar pehle se RAF pending hai toh cancel karo
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      currentFrameRef.current = frameIndex;
      drawFrame(frameIndex);
      rafRef.current = null;
    });
  });

  return (
    <div
      className="fixed top-0 left-0 w-full h-screen overflow-hidden bg-[#050505]"
      style={{ zIndex: 0 }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease",
          display: "block",
          willChange: "contents", // GPU ko hint
        }}
      />

      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest font-sans">
          LOADING SEQUENCE...
        </div>
      )}

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #050505 130%)",
        }}
      />
    </div>
  );
}
