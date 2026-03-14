"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent } from "framer-motion";

export default function CanvasSequence({ scrollProgress }) {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [loaded, setLoaded] = useState(false);
  const frameCount = 240;

  useEffect(() => {
    let loadCount = 0;
    const loadedImages = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadCount++;
        if (loadCount === 1) {
          setLoaded(true);
          renderFrameFromRef(0, loadedImages);
        }
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  const renderFrameFromRef = (index, imgs) => {
    const images = imgs || imagesRef.current;
    if (!images[index] || !canvasRef.current) return;
    const img = images[index];
    if (!img.complete || img.naturalWidth === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Set canvas size to match container
    const container = canvas.parentElement;
    const w = container ? container.clientWidth : window.innerWidth;
    const h = container ? container.clientHeight : window.innerHeight;

    canvas.width = w;
    canvas.height = h;

    // Cover-fit the image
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
  };

  useEffect(() => {
    if (loaded) {
      renderFrameFromRef(0);
    }
  }, [loaded]);

  useMotionValueEvent(scrollProgress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );
    requestAnimationFrame(() => renderFrameFromRef(frameIndex));
  });

  return (
    <div className="fixed top-0 left-0 w-full h-screen overflow-hidden bg-[#050505]" style={{ zIndex: 0 }}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.5s ease",
          display: "block",
        }}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest font-sans">
          LOADING SEQUENCE...
        </div>
      )}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050505_120%)] pointer-events-none" />
    </div>
  );
}