"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowProps {
  children: ReactNode;
  className?: string;
  color?: string;
}

export function Glow({ children, className = "", color = "rgba(201, 169, 98, 0.3)" }: GlowProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        boxShadow: `0 0 30px ${color}, 0 0 60px ${color}`,
      }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
