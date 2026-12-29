"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";
import { domainFromUrl } from "@/lib/utils";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-hidden bg-elev"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <h2 id="project-modal-title" className="font-extrabold">
              {project.name}
            </h2>
            <p className="font-mono text-xs muted">{domainFromUrl(project.url)}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="grid h-10 w-10 place-items-center bg-bg"
            aria-label="Cerrar vista previa"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[62vh] overflow-y-auto bg-bg">
          {project.fullImage || project.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.fullImage || project.coverImage}
              alt={`Captura completa del sitio ${project.name}`}
              className="w-full"
            />
          ) : (
            <div className="grid min-h-64 place-items-center muted">
              Captura pendiente de generar
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-3 border-t border-line p-4">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Visitar sitio
          </a>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
