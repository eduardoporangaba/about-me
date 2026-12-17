import Image from "next/image";
import { moreProjectsHref, projects, type Project } from "../data/projects";
import { Reveal } from "./motion/reveal";
import { Spotlight } from "./motion/spotlight";

/** Grade de projetos, terminando com um card "em breve" que leva ao GitHub. */
export function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => (
        <Reveal key={project.title} delay={index * 0.08} className="h-full">
          <ProjectCard project={project} />
        </Reveal>
      ))}
      <Reveal delay={projects.length * 0.08} className="h-full">
        <MoreProjectsCard />
      </Reveal>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, status, repo, demo, image, note } = project;

  return (
    <Spotlight
      as="article"
      className="gradient-border group flex h-full flex-col overflow-hidden rounded-3xl shadow-elevated transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none"
    >
      {/* Capa: imagem do projeto ou um gradiente com a inicial */}
      <div className="relative h-44 overflow-hidden border-b border-line">
        {image ? (
          <Image
            src={image}
            alt={`Captura de tela do projeto ${title}`}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="surface-gradient flex h-full items-center justify-center">
            <span className="sheen absolute inset-0" />
            <span
              aria-hidden="true"
              className="text-gradient-animated animate-gradient-pan font-sans text-7xl font-black motion-reduce:animate-none"
            >
              {title.charAt(0)}
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-line bg-background/70 px-3 py-1 text-[11px] font-semibold tracking-normal text-accent-soft backdrop-blur">
          {status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-sans text-xl font-bold tracking-tight text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 tracking-normal text-muted">{description}</p>

        <ul aria-label="Tecnologias" className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent/10 px-3 py-1 text-xs tracking-normal text-accent-soft"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5 text-sm font-semibold tracking-normal">
          {repo && <ProjectLink href={repo} label="Código" />}
          {demo && <ProjectLink href={demo} label="Ver online" />}
          {!repo && !demo && note && (
            <span className="text-xs font-medium text-muted">{note}</span>
          )}
        </div>
      </div>
    </Spotlight>
  );
}

function ProjectLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent-2 focus-visible:text-accent-2 focus-visible:outline-none"
    >
      {label}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}

function MoreProjectsCard() {
  return (
    <a
      href={moreProjectsHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-line-strong bg-surface/30 p-8 text-center transition-colors duration-300 hover:border-accent-2/50 hover:bg-surface/60 focus-visible:border-accent-2/60 focus-visible:outline-none"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line text-2xl text-accent-soft transition-transform duration-300 group-hover:rotate-90 motion-reduce:transform-none">
        +
      </span>
      <span className="mt-4 font-sans text-lg font-bold tracking-tight text-white">
        Mais projetos em breve
      </span>
      <span className="mt-2 max-w-xs text-sm leading-6 tracking-normal text-muted">
        Acompanhe o que estou construindo no GitHub.
      </span>
    </a>
  );
}
