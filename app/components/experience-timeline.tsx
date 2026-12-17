import { experiences } from "../data/experiences";
import { Reveal } from "./motion/reveal";
import { Spotlight } from "./motion/spotlight";

/** Linha do tempo vertical com todas as experiências visíveis de uma vez. */
export function ExperienceTimeline() {
  return (
    <ol className="relative space-y-8 pl-8 sm:pl-10">
      {/* Trilho da linha do tempo */}
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-[7px] top-2 w-px bg-linear-to-b from-accent via-accent-2/50 to-transparent sm:left-[9px]"
      />

      {experiences.map((exp, index) => (
        <Reveal
          as="li"
          key={`${exp.role}-${exp.period}`}
          delay={index * 0.12}
          className="relative"
        >
          {/* Marcador */}
          <span
            aria-hidden="true"
            className="absolute -left-8 top-6 flex h-4 w-4 items-center justify-center sm:-left-10 sm:h-5 sm:w-5"
          >
            {exp.current && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-2/50 motion-reduce:animate-none" />
            )}
            <span
              className={`relative h-3 w-3 rounded-full border-2 sm:h-3.5 sm:w-3.5 ${
                exp.current
                  ? "border-accent-2 bg-accent-2 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                  : "border-accent bg-background"
              }`}
            />
          </span>

          <Spotlight
            as="article"
            color="rgb(34 211 238 / 0.10)"
            className="rounded-2xl border border-line bg-surface/60 p-6 shadow-elevated backdrop-blur-sm transition-colors duration-300 hover:border-line-strong sm:p-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {exp.period}
              </p>
              {exp.current && (
                <span className="rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-normal text-accent-2">
                  Atual
                </span>
              )}
            </div>

            <h3 className="mt-3 font-sans text-xl font-bold tracking-tight text-white sm:text-2xl">
              {exp.role}
            </h3>
            <p className="mt-1 text-sm tracking-normal text-accent-soft">
              {exp.company} · {exp.area}
            </p>

            <ul className="mt-5 space-y-3">
              {exp.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-6 tracking-normal text-foreground/85 sm:text-[15px]"
                >
                  <span aria-hidden="true" className="mt-px shrink-0 text-accent">
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul aria-label="Habilidades" className="mt-5 flex flex-wrap gap-2">
              {exp.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line px-3 py-1 text-xs tracking-normal text-accent-soft/90"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Spotlight>
        </Reveal>
      ))}
    </ol>
  );
}
