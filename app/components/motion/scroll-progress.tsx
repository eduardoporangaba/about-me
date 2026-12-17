"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Barra fina no topo que mostra quanto da página já foi lido. */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-60 h-[3px] origin-left bg-linear-to-r from-accent via-accent-2 to-accent-3"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
    />
  );
}
