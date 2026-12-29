"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "@/components/ProjectPreview";

type Props = {
  project: Project;
  featured?: boolean;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, featured, onOpen }: Props) {
  return (
    <article className="group">
      <ProjectPreview
        name={project.name}
        url={project.url}
        coverImage={project.coverImage}
        fullImage={project.fullImage}
        onOpenPreview={() => onOpen(project)}
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            {project.categories[0]}
            {project.country ? ` · ${project.country}` : ""}
          </p>
          <h3 className={`mt-2 font-extrabold ${featured ? "text-3xl" : "text-2xl"}`}>
            {project.name}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-6 muted">{project.description}</p>
          {project.technologies.length ? (
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] muted">
              {project.technologies.join(" · ")}
            </p>
          ) : null}
        </div>
        <ArrowUpRight className="mt-1 shrink-0 text-accent opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary min-h-10 px-4 text-xs"
        >
          Visitar sitio
        </a>
        <button
          type="button"
          className="btn btn-ghost min-h-10 px-4 text-xs"
          onClick={() => onOpen(project)}
        >
          Ver proyecto
        </button>
      </div>
    </article>
  );
}
