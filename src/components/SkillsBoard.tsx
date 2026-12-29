"use client";

import { useState } from "react";
import { skillCategories } from "@/data/skills";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function SkillsBoard({ compact = false }: { compact?: boolean }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      {skillCategories.map((category) => {
        const showAll = expanded[category.id];
        const items = showAll
          ? category.items
          : category.items.slice(0, category.previewCount);
        return (
          <Reveal key={category.id}>
            <article
              className={cn(
                "border-t border-line py-8",
                category.featured && "bg-[linear-gradient(90deg,rgba(201,212,0,0.06),transparent)] px-0 md:px-4",
              )}
            >
              <div className="grid gap-6 lg:grid-cols-[8rem_1fr]">
                <p className="display text-5xl text-accent">{category.number}</p>
                <div>
                  <h2 className="text-2xl font-extrabold md:text-3xl">{category.title}</h2>
                  <p className="mt-3 max-w-3xl leading-7 muted">{category.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="border border-line px-3 py-1.5 text-sm text-text"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  {category.items.length > category.previewCount ? (
                    <button
                      type="button"
                      className="mt-4 text-sm font-bold uppercase tracking-[0.14em] text-accent"
                      onClick={() =>
                        setExpanded((current) => ({
                          ...current,
                          [category.id]: !current[category.id],
                        }))
                      }
                    >
                      {showAll ? "Ver menos" : "Ver más"}
                    </button>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
      {compact ? null : (
        <AnimatedTitle className="sr-only">Listado completo de habilidades</AnimatedTitle>
      )}
    </div>
  );
}
