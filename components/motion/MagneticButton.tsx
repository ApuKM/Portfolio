"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";

export interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  innerClassName?: string;
  variant?: "primary" | "outline" | "ghost";
  magneticStrength?: number; // 0.1 to 0.5 (default: 0.3)
  traceSpeed?: number; // In seconds (default: 3)
  glowColor?: string; // Border trace color accent
  external?: boolean;
  download?: string | boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  innerClassName = "",
  variant = "primary",
  magneticStrength = 0.3,
  traceSpeed = 2.8,
  glowColor = "#38bdf8", // Sky blue
  external = false,
  download,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Motion values for physical button position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Motion values for inner text parallax (subtler movement)
  const textX = useMotionValue(0);
  const textY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 160, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);
  const smoothTextX = useSpring(textX, springConfig);
  const smoothTextY = useSpring(textY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || shouldReduceMotion || !buttonRef.current) return;

    const { left, top, width, height } =
      buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const deltaX = (e.clientX - centerX) * magneticStrength;
    const deltaY = (e.clientY - centerY) * magneticStrength;

    x.set(deltaX);
    y.set(deltaY);
    textX.set(deltaX * 0.45);
    textY.set(deltaY * 0.45);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    textX.set(0);
    textY.set(0);
  };

  // Variant styling
  const variantStyles = {
    primary:
      "bg-slate-900/90 text-white hover:text-white border-transparent",
    outline:
      "bg-slate-950/60 text-slate-200 hover:text-white border-transparent",
    ghost:
      "bg-transparent text-slate-300 hover:text-white border-transparent",
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        x: shouldReduceMotion ? 0 : smoothX,
        y: shouldReduceMotion ? 0 : smoothY,
      }}
      className={`group relative inline-flex items-center justify-center select-none ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      {/* 1. Diffuse glow bloom behind the button */}
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-2xl bg-blue-500/20 blur-lg transition-opacity duration-500"
        style={{
          opacity: isHovered && !disabled ? 0.8 : 0,
        }}
      />

      {/* 2. Outer container that clips the 1px rotating border trace */}
      <div className="relative overflow-hidden rounded-xl p-[1px] transition-transform duration-200 active:scale-95">
        {/* Animated Conic Gradient Border Trace */}
        <motion.div
          aria-hidden="true"
          animate={{
            rotate: isHovered && !disabled && !shouldReduceMotion ? 360 : 0,
          }}
          transition={{
            duration: traceSpeed,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-[-200%] transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0.25,
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 270deg, ${glowColor} 330deg, #60a5fa 360deg)`,
          }}
        />

        {/* 3. Button Body */}
        <div
          className={`relative z-10 flex items-center justify-center gap-2.5 rounded-[11px] px-6 py-3 text-sm font-semibold tracking-wide backdrop-blur-md transition-colors duration-200 ${variantStyles[variant]} ${innerClassName}`}
        >
          {/* Inner content with secondary parallax */}
          <motion.div
            style={{
              x: shouldReduceMotion ? 0 : smoothTextX,
              y: shouldReduceMotion ? 0 : smoothTextY,
            }}
            className="flex items-center gap-2"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          {content}
        </a>
      );
    }

    if (download) {
      return (
        <a
          href={href}
          download={typeof download === "string" ? download : true}
          className="inline-block"
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className="inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block bg-transparent p-0 border-none outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 rounded-xl"
    >
      {content}
    </button>
  );
}

