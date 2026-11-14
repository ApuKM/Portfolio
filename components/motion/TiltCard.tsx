"use client";

import React, { useRef, useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

export interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number; // Maximum tilt angle in degrees (default: 8)
  scaleOnHover?: number; // Slight zoom on hover (default: 1.02)
  perspective?: number; // Perspective distance in px (default: 1000)
  glareEffect?: boolean; // Glass specular sheen
  glareOpacity?: number; // Max glare opacity (default: 0.12)
  glareColor?: string; // Glare gradient color
}

export default function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  scaleOnHover = 1.02,
  perspective = 1000,
  glareEffect = true,
  glareOpacity = 0.12,
  glareColor = "rgba(20, 184, 166, 0.2)", // Subtle teal sheen matching theme accent
}: TiltCardProps) {
  // Stationary wrapper ref avoids the bounding-box feedback loop jitter
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Normalized mouse coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Glare percentage positions (0% to 100%)
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  // Physics spring settings for smooth, fluid motion
  const springConfig = { damping: 22, stiffness: 180, mass: 0.1 };
  const rotateX = useSpring(mouseY, springConfig);
  const rotateY = useSpring(mouseX, springConfig);
  const scale = useSpring(isHovered ? scaleOnHover : 1, springConfig);

  // Dynamic glare spotlight
  const glareBackground = useMotionTemplate`radial-gradient(400px circle at ${glareX}% ${glareY}%, ${glareColor}, transparent 70%)`;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !wrapperRef.current) return;

      const rect = wrapperRef.current.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      // Calculate relative position [-0.5, 0.5]
      const normalizedX = clientX / rect.width - 0.5;
      const normalizedY = clientY / rect.height - 0.5;

      // Invert Y axis for natural tilt angle
      mouseX.set(normalizedX * maxTilt);
      mouseY.set(-normalizedY * maxTilt);

      // Percentage for glare
      glareX.set((clientX / rect.width) * 100);
      glareY.set((clientY / rect.height) * 100);
    },
    [maxTilt, mouseX, mouseY, glareX, glareY, shouldReduceMotion]
  );

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: `${perspective}px`,
      }}
      className={`relative w-full ${className}`}
    >
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          scale: shouldReduceMotion ? 1 : scale,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full will-change-transform rounded-2xl"
      >
        {/* Child Content */}
        <div className="relative h-full w-full [transform-style:preserve-3d]">
          {children}
        </div>

        {/* Dynamic Specular Sheen / Glare Layer */}
        {glareEffect && !shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-2xl transition-opacity duration-300"
            style={{
              background: glareBackground,
              opacity: isHovered ? glareOpacity : 0,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
