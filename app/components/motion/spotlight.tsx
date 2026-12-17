"use client";

import type { PointerEvent, ReactNode } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
  /** Cor do brilho que segue o cursor. */
  color?: string;
};

/**
 * Card com um brilho radial que acompanha o mouse. A posição vai em
 * variáveis CSS, sem re-renderizar o React a cada movimento.
 */
export function Spotlight({
  children,
  className = "",
  as: Tag = "div",
  color = "rgb(168 85 247 / 0.16)",
}: SpotlightProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <Tag
      onPointerMove={handlePointerMove}
      className={`group/spot relative isolate ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${color}, transparent 70%)`,
        }}
      />
      {children}
    </Tag>
  );
}
