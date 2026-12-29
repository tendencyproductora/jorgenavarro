"use client";

import { useEffect, useRef } from "react";
import { getPublishedClientProjects } from "@/data/projects";
import { getPublishedProducts } from "@/data/products";
import { profile } from "@/data/profile";
import { gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

export function Stats() {
  const root = useRef<HTMLElement>(null);
  const items = [
    { value: profile.yearsExperience, label: "Años de experiencia digital." },
    { value: getPublishedClientProjects().length, label: "Sitios web publicados en el portfolio." },
    { value: profile.agenciesCount, label: "Agencias de desarrollo y marketing." },
    { value: getPublishedProducts().length, label: "Productos digitales propios." },
  ];

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    registerGsap();
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const end = Number(node.dataset.count || 0);
        const state = { value: 0 };
        gsap.to(state, {
          value: end,
          duration: 1.3,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(state.value));
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="border-y border-line bg-elev">
      <div className="container-jn grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <p className="display text-6xl text-accent" data-count={item.value}>
              {item.value}
            </p>
            <p className="mt-3 max-w-[16rem] text-sm leading-6 muted">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
