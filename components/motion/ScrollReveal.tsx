"use client";

import React from "react";
import { motion, Variants, useReducedMotion } from "framer-motion";

export interface ScrollRevealContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  viewportAmount?: number | "some" | "all";
  once?: boolean;
}

export interface ScrollRevealItemProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  duration?: number;
  blurEffect?: boolean;
}

export function ScrollRevealContainer({
  children,
  className = "",
  staggerDelay = 0.12,
  delayChildren = 0.05,
  viewportAmount = 0.15,
  once = true,
}: ScrollRevealContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
        delayChildren: shouldReduceMotion ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: viewportAmount }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealItem({
  children,
  className = "",
  yOffset = 36,
  duration = 0.65,
  blurEffect = true,
}: ScrollRevealItemProps) {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : yOffset,
      filter: blurEffect && !shouldReduceMotion ? "blur(6px)" : "none",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0.2 : duration,
        ease: [0.22, 1, 0.36, 1], // Smooth organic cubic bezier
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

// Compound component pattern supporting both <ScrollReveal.Container> and <ScrollReveal> directly
export const ScrollReveal = Object.assign(ScrollRevealContainer, {
  Container: ScrollRevealContainer,
  Item: ScrollRevealItem,
});

export default ScrollReveal;
