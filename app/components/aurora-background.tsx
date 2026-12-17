/**
 * Fundo "aurora": três manchas de cor desfocadas que se movem devagar,
 * com uma textura granulada por cima. Só CSS, sem JavaScript.
 *
 * Deve ficar dentro de um elemento com `relative isolate`, para que o
 * `-z-10` o coloque atrás do conteúdo e acima do fundo da página.
 */
export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[110vh] overflow-hidden mask-[linear-gradient(to_bottom,black_55%,transparent)]"
    >
      <div className="absolute -left-[10%] -top-[20%] h-[38rem] w-[38rem] rounded-full bg-accent/35 blur-[120px] will-change-transform animate-aurora-1 motion-reduce:animate-none" />
      <div className="absolute -right-[10%] top-[5%] h-[34rem] w-[34rem] rounded-full bg-accent-2/20 blur-[120px] will-change-transform animate-aurora-2 motion-reduce:animate-none" />
      <div className="absolute left-1/2 top-[35%] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent-3/15 blur-[120px] will-change-transform animate-aurora-3 motion-reduce:animate-none" />
      <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
    </div>
  );
}
