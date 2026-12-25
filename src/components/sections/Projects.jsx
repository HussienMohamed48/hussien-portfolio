import {
  Croissant,
  Pill,
  Swords,
  TrendingUp,
  Smartphone,
  Dumbbell,
  Server,
  Columns3,
  ListChecks,
  Github,
  ExternalLink,
  ImageOff,
} from "lucide-react";
import { PROJECTS } from "../../data/projects";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Card from "../ui/Card";

const ICONS = { Croissant, Pill, Swords, Smartphone, Dumbbell, Server, TrendingUp, Columns3, ListChecks };

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built."
          description="A mix of front-end, back-end and game projects — each one taught me something different about building software."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => {
            const Icon = ICONS[project.icon];
            const hasLinks = project.github || project.liveDemo;
            return (
              <Reveal key={project.id} delay={i * 0.1}>
                <Card className="group flex h-full flex-col overflow-hidden p-0">
                  <div className="relative h-40 overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} — screenshot of the live site`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className={`relative flex h-full items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}
                        role="img"
                        aria-label={`${project.title} — icon placeholder, no screenshot available`}
                      >
                        <div className="absolute inset-0 opacity-20 dot-grid" />
                        <Icon
                          size={56}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className="relative text-white drop-shadow-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                        />
                        <span className="absolute bottom-3 right-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-white/70">
                          <ImageOff size={12} aria-hidden="true" />
                          No preview available
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                    <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 dark:bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-primary dark:text-accent">
                      {project.type}
                    </span>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-slate-200 dark:border-slate-800 px-3 py-1 font-mono text-[11px] text-slate-600 dark:text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {hasLinks && (
                      <div className="flex gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-accent transition-colors"
                          >
                            <Github size={15} aria-hidden="true" />
                            Code
                          </a>
                        )}
                        {project.liveDemo && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-accent transition-colors"
                          >
                            <ExternalLink size={15} aria-hidden="true" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        
      </div>
    </section>
  );
}
