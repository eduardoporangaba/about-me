"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  /** Atraso em segundos, para criar efeito cascata entre itens. */
  delay?: number;
  className?: string;
  as?: "div" | "li";
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Faz o conteúdo surgir (opacidade, deslocamento e desfoque) quando entra
 * na tela pela primeira vez. Com "reduzir movimento" ativo, aparece na hora.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.7, ease: EASE_OUT, delay }
      }
    >
      {children}
    </Component>
  );
}
