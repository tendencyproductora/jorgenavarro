"use client";

import { useState } from "react";
import { agencyIntro, experience } from "@/data/experience";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { DrawLine, Reveal } from "@/components/Reveal";

export function Experience() {
  const [open, setOpen] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <section className="section-pad">
      <div className="container-jn">
        <p className="eyebrow">Trayectoria</p>
        <AnimatedTitle className="mt-4 max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)]">
          Experiencia en agencias
        </AnimatedTitle>
        <Reveal>
          <p className="mt-6 max-w-2xl leading-7 muted">{agencyIntro}</p>
        </Reveal>
        <div className="mt-14">
          {experience.map((item) => {
            const expanded = open === item.id;
            return (
              <article key={item.id} className="group">
                <DrawLine />
                <button
                  type="button"
                  className="grid w-full gap-4 py-8 text-left md:grid-cols-[7rem_1fr_auto] md:items-start"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : item.id)}
                >
                  <span className="display text-5xl text-accent md:text-6xl">{item.number}</span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.16em] text-accent">
                      {item.company}
                    </span>
                    <span className="mt-2 block text-2xl font-extrabold md:text-3xl">
                      {item.specialty}
                    </span>
                    <span className="mt-2 block text-sm muted">
                      {item.location}
                      {item.current ? " · Actualidad" : ""}
                    </span>
                    <span className="mt-3 block max-w-2xl text-sm leading-6 muted">
                      {item.role}
                    </span>
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-accent">
                    {expanded ? "Cerrar" : "Ver más"}
                  </span>
                </button>
                {expanded ? (
                  <div className="pb-8 md:pl-[7rem]">
                    <p className="max-w-3xl leading-7 muted">{item.summary}</p>
                    {item.responsibilities ? (
                      <ul className="mt-4 grid gap-2 text-sm muted md:grid-cols-2">
                        {item.responsibilities.map((entry) => (
                          <li key={entry}>· {entry}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
          <DrawLine />
        </div>
      </div>
    </section>
  );
}
