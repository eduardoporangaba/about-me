import type { Metadata } from "next";
import Image from "next/image";
import { AuroraBackground } from "./components/aurora-background";
import { ContainerScroll } from "./components/container-scroll";
import { ExperienceTimeline } from "./components/experience-timeline";
import { HeroActions } from "./components/hero-actions";
import { HeroTitle } from "./components/hero-title";
import { Reveal } from "./components/motion/reveal";
import { ScrollProgress } from "./components/motion/scroll-progress";
import { ProjectGrid } from "./components/project-grid";
import { SectionHeading } from "./components/section-heading";
import { SocialGlassNavbar } from "./components/social-glass-navbar";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background font-mono tracking-wide">
      <ScrollProgress />
      <AuroraBackground />
      <SocialGlassNavbar />

      {/* Espaço para compensar navbar fixa */}
      <div className="pt-20" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero section */}
        <section className="overflow-visible pt-4 sm:pt-6">
          <ContainerScroll
            titleComponent={
              <div className="space-y-4">
                <Reveal>
                  <p className="text-base font-medium tracking-normal text-accent-soft/80 sm:text-lg">
                    Opa! me chamo
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <HeroTitle />
                </Reveal>
                <Reveal delay={0.25}>
                  <HeroActions />
                </Reveal>
              </div>
            }
          >
            <div
              id="sobre"
              className="about-card-scrollbar relative h-full scroll-mt-28 overflow-x-hidden overflow-y-auto surface-gradient px-5 py-6 text-left sm:scroll-mt-32 sm:px-8 sm:py-8 md:px-12 md:py-10 xl:px-14 xl:py-12"
            >
              <div className="absolute inset-0 sheen" />
              <div className="relative z-10 flex min-h-full flex-col justify-start gap-5">
                <div className="flex min-w-0 flex-col gap-4 xl:gap-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-200/80 sm:text-sm sm:tracking-[0.22em]">
                      Sobre mim
                    </p>
                    <p className="mt-3 max-w-3xl text-[13px] leading-6 tracking-normal text-foreground sm:text-sm sm:leading-6 md:text-base md:leading-7 xl:mt-5 xl:text-base xl:leading-7">
                      Olá! Sou Eduardo, um entusiasta de tecnologia trabalhando
                      como Assistente na área de desenvolvimento. Minha jornada
                      envolve projetos com JavaScript, TypeScript, React, HTML e
                      CSS, aplicados tanto em iniciativas pessoais quanto
                      profissionais, mesmo que não seja minha função principal.
                      Com experiência ainda em crescimento, aprendo algo novo
                      todos os dias e busco evoluir para me tornar um
                      desenvolvedor Full-Stack e, eventualmente, um Engenheiro
                      de Software.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] text-purple-100/80 sm:text-xs md:text-sm">
                    <span className="rounded-full border border-line px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2">
                      JavaScript
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2">
                      TypeScript
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2">
                      React
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2">
                      Suporte T.I.
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </ContainerScroll>
        </section>

        {/* Experiências */}
        <section
          id="experiencia"
          className="mt-16 scroll-mt-28 py-10 sm:mt-12 sm:scroll-mt-32 sm:py-12 md:mt-0"
        >
          <Reveal>
            <SectionHeading eyebrow="Trajetória" title="Experiência" />
          </Reveal>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,440px)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(380px,480px)]">
            <div className="order-2 min-w-0 lg:order-1">
              <ExperienceTimeline />
            </div>

            <aside
              aria-label="Foto de Eduardo Porangaba"
              className="order-1 mx-auto w-full max-w-md lg:sticky lg:top-28 lg:order-2 lg:mx-0 lg:max-w-none"
            >
              <Reveal delay={0.15}>
                <div className="relative overflow-hidden rounded-[28px] border border-line surface-gradient p-3 shadow-elevated">
                  <div className="absolute inset-0 sheen" />
                  <div className="relative z-10 overflow-hidden rounded-2xl border border-line bg-surface-deep/70 p-2">
                    <Image
                      src="/eu_2.png"
                      alt="Eduardo Porangaba"
                      width={1179}
                      height={851}
                      sizes="(max-width: 767px) 92vw, (max-width: 1279px) 420px, 480px"
                      className="h-auto w-full rounded-xl object-contain"
                    />
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>

        {/* Projetos */}
        <section
          id="projetos"
          className="scroll-mt-28 py-10 sm:scroll-mt-32 sm:py-16"
        >
          <Reveal>
            <SectionHeading
              eyebrow="Portfólio"
              title="Projetos"
              description="Alguns trabalhos pessoais e profissionais em que coloquei a mão no código."
            />
          </Reveal>
          <ProjectGrid />
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-muted py-6 mt-10 border-t border-line">
          Projeto adaptado por Eduardo Porangaba usando Next.js, TypeScript e
          TailwindCSS.
          <br />© {new Date().getFullYear()}, Portfólio de Apresentação Pessoal.
        </footer>
      </main>
    </div>
  );
}
