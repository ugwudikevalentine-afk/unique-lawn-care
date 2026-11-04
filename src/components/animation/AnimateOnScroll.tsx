"use client";

import { motion, Variants } from "framer-motion";
import { fadeUp, defaultTransition } from "./motion-config";

interface AnimateOnScrollProps {
  children: React.ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  once?: boolean;
  amount?: number;
}

export function AnimateOnScroll({
  children,
  variants = fadeUp,
  delay = 0,
  className,
  once = true,
  amount = 0.15,
}: AnimateOnScrollProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ ...defaultTransition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}