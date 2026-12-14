"use client";

import { MotionConfig, motion } from "framer-motion";

export default function Reveal({ children, delay = 0, className }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}