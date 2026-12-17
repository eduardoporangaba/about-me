"use client";

import { TypeAnimation } from "react-type-animation";

const roles = [
  "Desenvolvimento Web",
  "React · TypeScript · Next.js",
  "Suporte & Infraestrutura de T.I.",
];

/**
 * Nome fixo com gradiente animado e, abaixo, as áreas de atuação sendo
 * digitadas em sequência. O nome não é mais redigitado: fica legível o
 * tempo todo e acessível para leitores de tela e buscadores.
 */
export function HeroTitle() {
  return (
    <div className="flex flex-col items-center">
      <h1
        className="text-gradient-animated animate-gradient-pan font-sans text-[clamp(2.75rem,9vw+1rem,7rem)] font-black uppercase leading-[1.02] tracking-tight drop-shadow-[0_6px_28px_rgba(168,85,247,0.35)] motion-reduce:animate-none"
      >
        <span className="block">Eduardo</span>
        <span className="block">Porangaba</span>
      </h1>

      <p className="mt-5 flex h-7 items-center justify-center text-base font-medium tracking-normal text-foreground/80 sm:text-lg">
        <span className="sr-only">{roles.join(", ")}</span>
        <span aria-hidden="true" className="flex items-center gap-1">
          <TypeAnimation
            sequence={roles.flatMap((role) => [role, 2200])}
            speed={45}
            deletionSpeed={65}
            repeat={Infinity}
            cursor={false}
            wrapper="span"
          />
          <span className="inline-block h-5 w-[2px] translate-y-px animate-pulse bg-accent-2" />
        </span>
      </p>
    </div>
  );
}
