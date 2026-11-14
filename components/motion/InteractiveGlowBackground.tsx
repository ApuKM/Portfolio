"use client";

import React, { useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

export interface InteractiveGlowBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  glowColor?: string;
  secondaryGlowColor?: string;
  glowRadius?: number;
  showGrid?: boolean;
}

export default function InteractiveGlowBackground({
  children,
  className = "",
  glowColor = "rgba(56, 189, 248, 0.15)", // Electric cyan/blue
  secondaryGlowColor = "rgba(37, 99, 235, 0.10)", // Deep sapphire blue
  glowRadius = 480,
  showGrid = true,
}: InteractiveGlowBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Raw cursor position values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth physics spring interpolation
  const springConfig = { damping: 28, stiffness: 140, mass: 0.15 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Dynamic radial gradient template that updates at 60/120fps on GPU without React re-renders
  const dynamicGlow = useMotionTemplate`radial-gradient(${glowRadius}px circle at ${smoothX}px ${smoothY}px, ${glowColor}, transparent 75%)`;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY]
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full overflow-hidden bg-[#030712] text-slate-100 ${className}`}
    >
      {/* 1. Static ambient ambient glows for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-1/4 h-[500px] w-[500px] translate-x-1/2 rounded-full bg-cyan-600/10 blur-[140px]"
      />

      {/* 2. Optional subtle tech dot/grid pattern */}
      {showGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"
        />
      )}

      {/* 3. Interactive cursor radial glow layer (GPU accelerated) */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out"
          style={{
            background: dynamicGlow,
            opacity: isHovered ? 1 : 0,
          }}
        />
      )}

      {/* Fallback ambient highlight for reduced motion */}
      {shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background: `radial-gradient(600px circle at 50% 25%, ${secondaryGlowColor}, transparent 70%)`,
          }}
        />
      )}

      {/* Foreground Children */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

