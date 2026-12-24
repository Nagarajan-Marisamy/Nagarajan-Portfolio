import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

const BASE_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, className = '', delay = 0, y = 32 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-48px' }}
        transition={{ duration: 0.4, delay, ease: BASE_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.97, rotateX: 8, transformPerspective: 1000 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, transformPerspective: 1000 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.72, delay, ease: BASE_EASE }}
    >
      {children}
    </motion.div>
  );
}
