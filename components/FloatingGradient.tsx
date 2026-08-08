"use client";
import { motion } from "framer-motion";

export default function FloatingGradient({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`floating-gradient ${className}`}
      animate={{ y: [0, -18, 0], x: [0, 8, -6, 0], rotate: [0, 3, -2, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}