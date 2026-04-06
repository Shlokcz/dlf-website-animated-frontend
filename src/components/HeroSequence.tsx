"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/utils/cn";

const FRAME_COUNT = 160;

export default function HeroSequence() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="relative w-full h-[400vh] bg-black">
        <div className="sticky top-0 w-full h-screen flex items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="text-accent font-playfair tracking-widest text-sm uppercase">Loading Experience...</p>
          </div>
        </div>
      </div>
    );
  }

  return <HeroSequenceContent />;
}

function HeroSequenceContent() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      // frame_000.webp to frame_159.webp
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/frames/frame_${paddedIndex}.webp`;

      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setLoaded(true);
        }
      };

      loadedImages.push(img);
    }

    setImages(loadedImages);
  }, []);

  const { scrollY } = useScroll();

  // Apply butter-smooth physics momentum to raw scroll
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 40,
    damping: 15,
    mass: 0.5,
  });

  // Calculate zoom scale during scroll
  const scale = useTransform(smoothScrollY, [0, typeof window !== "undefined" ? window.innerHeight * 3 : 3000], [1, 1.15]);
  // Calculate overlay opacity based on scroll to transition out
  const overlayOpacity = useTransform(smoothScrollY, [typeof window !== "undefined" ? window.innerHeight * 2.4 : 2400, typeof window !== "undefined" ? window.innerHeight * 3 : 3000], [0.3, 0.8]);

  useEffect(() => {
    if (!loaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      // Get current scroll fraction [0, 1] relative to the 400vh container (scrollable distance is 300vh)
      const fraction = Math.min(1, Math.max(0, smoothScrollY.get() / (window.innerHeight * 3)));

      // Calculate which frame to show
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(fraction * FRAME_COUNT)
      );

      const img = images[frameIndex];

      if (img && img.complete) {
        // Ensure high-resolution rendering
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        // Aspect ratio handling (cover)
        const canvasRatio = window.innerWidth / window.innerHeight;
        const imgRatio = img.width / img.height;

        let drawWidth = window.innerWidth;
        let drawHeight = window.innerHeight;
        let offsetX = 0;
        let offsetY = 0;

        if (imgRatio > canvasRatio) {
          // image is wider than canvas
          drawWidth = window.innerHeight * imgRatio;
          offsetX = (window.innerWidth - drawWidth) / 2;
        } else {
          // image is taller than canvas
          drawHeight = window.innerWidth / imgRatio;
          offsetY = (window.innerHeight - drawHeight) / 2;
        }

        // Clear and draw
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, images, smoothScrollY]);

  // Fallback while loading frames
  if (!loaded) {
    return (
      <div className="relative w-full h-[400vh] bg-black">
        <div className="sticky top-0 w-full h-screen flex items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="text-accent font-playfair tracking-widest text-sm uppercase">Loading Experience...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400vh]">
      {/* Sticky container that holds the canvas */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
        <motion.canvas
          ref={canvasRef}
          style={{ scale }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Glow overlay */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none"
        />

        {/* Text Overlay pinned inside the canvas area */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-20 z-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-6 drop-shadow-2xl">
              Building India’s <br className="hidden md:block" /> Future Skylines
            </h1>
            <p className="font-sans text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light tracking-wide">
              Luxury living and world-class developments crafted with precision.
            </p>
            <button className="bg-accent text-black font-medium tracking-wide uppercase text-sm px-10 py-4 rounded-full pointer-events-auto hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              Explore Projects
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
