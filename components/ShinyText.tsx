"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./ShinyText.module.css";

type ShinyTextProps = {
  children: string;
  className?: string;
  /** Base fill color */
  baseColor?: string;
  /** Highlight color that sweeps across */
  shineColor?: string;
  /** Full cycle duration in seconds */
  speed?: number;
  /** Gradient cone angle in degrees */
  spread?: number;
};

/**
 * Gradient shine sweep on text (DesignPro-style), via framer-motion + background-clip.
 */
export function ShinyText({
  children,
  className,
  baseColor = "#64CEFB",
  shineColor = "#ffffff",
  speed = 3,
  spread = 100,
}: ShinyTextProps) {
  const reduce = useReducedMotion();
  const half = Math.max(8, Math.min(40, spread / 4));

  const gradient = `linear-gradient(${spread}deg, ${baseColor} 0%, ${baseColor} ${50 - half}%, ${shineColor} 50%, ${baseColor} ${50 + half}%, ${baseColor} 100%)`;

  if (reduce) {
    return (
      <span className={`${styles.text} ${className ?? ""}`} style={{ color: baseColor }}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      className={`${styles.text} ${styles.shiny} ${className ?? ""}`}
      style={{ backgroundImage: gradient }}
      animate={{ backgroundPosition: ["200% center", "-200% center"] }}
      transition={{
        duration: speed,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      {children}
    </motion.span>
  );
}
