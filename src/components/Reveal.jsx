import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable scroll-reveal wrapper. Keeps animation timing consistent across sections
 * so the whole site moves as one system rather than random bouncing boxes.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
