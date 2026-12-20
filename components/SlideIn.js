"use client";

import { motion, useReducedMotion } from "framer-motion";

// Slides its content into place the first time it scrolls into view, then
// leaves it there, so scrolling back never shows an empty section
export default function SlideIn({
  x = 0,
  y = 0,
  duration = 0.7,
  className,
  children,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ x, y, opacity: 0 }}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px 10% 0px" }}
      transition={{ duration: reduceMotion ? 0 : duration }}
    >
      {children}
    </motion.div>
  );
}
