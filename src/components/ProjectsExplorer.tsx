"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  countByCategory,
  FEATURED_ORDER,
  getPublishedClientProjects,
  getUsedCategories,
  type Project,
} from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;

export function ProjectsExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const category = params.get("categoria") || "Todos";
  const query = params.get("q") || "";
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [active, setActive] = useState<Project | null>(null);

  const categories = ["Todos", ...getUsedCategories()];
  const projects = getPublishedClientProjects();

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        category === "Todos" || project.categories.includes(category as Project["categories"][number]);
      const haystack = `${project.name} ${project.categories.join(" ")} ${project.technologies.join(" ")} ${project.description}`.toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [projects, category, query]);

  const featured = filtered
    .filter((project) => project.featured)
    .sort((a, b) => {
      const ai = FEATURED_ORDER.indexOf(a.slug);
      const bi = FEATURED_ORDER.indexOf(b.slug);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
  const rest = filtered.filter((project) => !project.featured);
  const shownRest = rest.slice(0, Math.max(0, visible - featured.length));

  const update = (nextCategory: string, nextQuery: string) => {
    const search = new URLSearchParams();
    if (nextCategory !== "Todos") search.set("categoria", nextCategory);
    if (nextQuery) search.set("q", nextQuery);
    const suffix = search.toString();
    router.replace(suffix ? `${pathname}?${suffix}` : pathname, { scroll: false });
    setVisible(PAGE_SIZE);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={cn(
                "filter-btn border border-line px-3 py-2 text-xs font-bold uppercase tracking-[0.12em]",
                category === item && "border-accent bg-accent text-black",
              )}
              onClick={() => update(item, query)}
            >
              {item} ({countByCategory(item)})
            </button>
          ))}
        </div>
        <label className="block w-full max-w-xs">
          <span className="sr-only">Buscar proyectos</span>
          <input
            value={query}
            onChange={(event) => update(category, event.target.value)}
            placeholder="Buscar por nombre, rubro o tecnología"
            className="w-full border border-line bg-elev px-3 py-2 text-sm text-text outline-none"
          />
        </label>
      </div>

      {featured.length ? (
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} featured onOpen={setActive} />
          ))}
        </div>
      ) : null}

      <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
        {shownRest.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setActive} />
        ))}
      </div>

      {!filtered.length ? (
        <p className="mt-10 muted">No hay proyectos para esta búsqueda.</p>
      ) : null}

      {featured.length + shownRest.length < filtered.length ? (
        <div className="mt-10">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setVisible((value) => value + PAGE_SIZE)}
          >
            Ver más proyectos
          </button>
        </div>
      ) : null}

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </div>
  );
}
