"use client";

import { useState } from "react";
import { getPublishedProducts, inDevelopment, productsIntro } from "@/data/products";
import { ProjectPreview } from "@/components/ProjectPreview";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/data/projects";
import { ProjectModal } from "@/components/ProjectModal";

export function ProductsGrid() {
  const products = getPublishedProducts();
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section className="section-pad border-t border-line">
      <div className="container-jn">
        <p className="eyebrow">Productos digitales propios</p>
        <AnimatedTitle className="mt-4 max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)]">
          {productsIntro.title}
        </AnimatedTitle>
        <Reveal>
          <p className="mt-6 max-w-2xl leading-7 muted">{productsIntro.text}</p>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {products.map((product, index) => (
            <article key={product.id}>
              <p className="display text-4xl text-accent">0{index + 1}</p>
              <h3 className="mt-3 text-2xl font-extrabold">{product.name}</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 muted">{product.description}</p>
              <div className="mt-5">
                <ProjectPreview
                  name={product.name}
                  url={product.url}
                  coverImage={product.coverImage}
                  fullImage={product.coverImage?.replace("cover.webp", "full.webp")}
                  onOpenPreview={() =>
                    setActive({
                      id: product.id,
                      name: product.name,
                      slug: product.id,
                      url: product.url,
                      categories: [],
                      description: product.description,
                      technologies: [],
                      coverImage: product.coverImage,
                      fullImage: product.coverImage?.replace("cover.webp", "full.webp"),
                      featured: false,
                      published: true,
                      verified: true,
                      needsReview: product.needsReview,
                      projectType: "personal",
                      order: index,
                    })
                  }
                />
              </div>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-4"
              >
                Visitar sitio
              </a>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm muted">
          {inDevelopment.name}: {inDevelopment.text}
        </p>
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
