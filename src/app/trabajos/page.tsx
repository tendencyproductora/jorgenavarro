import { Suspense } from "react";
import { ProductsGrid } from "@/components/ProductsGrid";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Trabajos realizados | Jorge Navarro",
  description:
    "Selección de sitios web desarrollados para empresas, instituciones, agencias y profesionales, junto con productos digitales propios de Jorge Navarro.",
  path: "/trabajos",
});

export default function WorksPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-jn">
          <p className="eyebrow">03 · Trabajos realizados</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.2rem,7vw,4.6rem)]">Trabajos realizados</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 muted">
            Una selección de proyectos desarrollados para empresas, instituciones, agencias y
            profesionales de diferentes sectores.
          </p>
          <div className="mt-12">
            <Suspense fallback={<p className="muted">Cargando proyectos…</p>}>
              <ProjectsExplorer />
            </Suspense>
          </div>
        </div>
      </section>
      <ProductsGrid />
    </>
  );
}
