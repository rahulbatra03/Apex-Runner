"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent } from "framer-motion";

export default function CanvasSequence({ scrollProgress }) {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const frameCount = 240;

  useEffect(() => {
    const loadedImages = [];
    let loadCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Format number to 3 digits (e.g., 001, 045, 120)
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/ezgif-frame-${frameNum}.jpg`;
      img.onload = () => {
        loadCount++;
        // We consider it "loaded" enough to start when the first few frames are ready
        // But to be completely smooth, we should ideally wait for most of them.
        // For now, let's mark loaded when at least 1st frame is ready so we can show it
        if (i === 1) setLoaded(true);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const renderFrame = (index) => {
    if (!images[index] || !canvasRef.current) return;
    // Don't draw if the image hasn't finished downloading yet
    if (!images[index].complete || images[index].naturalWidth === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = images[index];

    // Using the intrinsic image size for the canvas grid
    if (canvas.width !== img.width || canvas.height !== img.height) {
      canvas.width = img.width;
      canvas.height = img.height;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
  };

  // Draw the first frame once loaded
  useEffect(() => {
    if (loaded && images.length > 0) {
      renderFrame(0);
    }
  }, [loaded]);

  // Subscribe to framer motion progress changes
  useMotionValueEvent(scrollProgress, "change", (latest) => {
    if (!loaded) return;
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.floor(latest * frameCount))
    );
    requestAnimationFrame(() => renderFrame(frameIndex));
  });

  return (
    <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#050505] -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-90 transition-opacity duration-1000"
        style={{ opacity: loaded ? 1 : 0 }}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-white/50 text-sm tracking-widest font-sans">
          LOADING SEQUENCE...
        </div>
      )}
      {/* A dark vignette overlay for a premium Apple-like feel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050505_120%)] pointer-events-none" />
    </div>
  );
}
