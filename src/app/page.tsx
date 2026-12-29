import Image from "next/image";
import Link from "next/link";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Stats } from "@/components/Stats";
import { TechMarquee } from "@/components/TechMarquee";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { education } from "@/data/education";
import { images } from "@/data/images";
import { profile } from "@/data/profile";
import { getFeaturedProjects, getPublishedClientProjects } from "@/data/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: profile.seo.title,
  description: profile.seo.description,
  path: "/",
});

export default function HomePage() {
  const featured = getFeaturedProjects().slice(0, 4);
  const publishedCount = getPublishedClientProjects().length;

  return (
    <>
      <Hero />
      <Stats />

      <section className="section-pad">
        <div className="container-jn grid gap-12 lg:grid-cols-[0.82fr_1.18fr] ">
          <div>
            <p className="eyebrow">Sobre mí</p>
            <AnimatedTitle className="mt-4 text-[clamp(2.1rem,5vw,3.6rem)]">
              {profile.professional.title}
            </AnimatedTitle>
            <div className="relative mt-8 aspect-[3/2] max-w-md overflow-hidden bg-elev">
              <Image
                src={images.profile.aboutSection}
                alt="Sitio web visto en un teléfono, con una computadora al fondo."
                fill
                unoptimized
                className="object-cover object-center"
                sizes="(max-width: 1024px) 90vw, 36vw"
              />
            </div>
          </div>
          <div className="space-y-5 leading-7 muted lg:pt-16">
            {profile.professional.paragraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-elev">
        <div className="container-jn ">
          <p className="eyebrow">Especialidades</p>
          <AnimatedTitle className="mt-4 max-w-3xl text-[clamp(2.1rem,5vw,3.6rem)]">
            Desarrollo, visibilidad y captación.
          </AnimatedTitle>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {profile.specialtiesHome.map((item) => (
              <Reveal key={item.number}>
                <article className="border-t border-line pt-6">
                  <p className="display text-5xl text-accent">{item.number}</p>
                  <h2 className="mt-4 text-2xl font-extrabold">{item.title}</h2>
                  <p className="mt-3 leading-7 muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Experience />
      <TechMarquee />

      <section className="section-pad">
        <div className="container-jn ">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Selección inicial</p>
              <AnimatedTitle className="mt-4 text-[clamp(2.1rem,5vw,3.6rem)]">
                Trabajos realizados
              </AnimatedTitle>
            </div>
            <Link href="/trabajos" className="btn btn-ghost">
              Ver los {publishedCount} sitios
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {featured.map((project) => (
              <Link key={project.id} href="/trabajos" className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-elev">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.coverImage || images.fallbackPortrait}
                    alt={`Vista previa de ${project.name}`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  {project.categories[0]}
                </p>
                <h3 className="mt-2 text-2xl font-extrabold">{project.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-elev">
        <div className="container-jn grid gap-10 lg:grid-cols-[0.9fr_1.1fr] ">
          <div className="relative min-h-80 overflow-hidden">
            <Image
              src={images.profile.workspace}
              alt="Espacio de trabajo con computadora y entorno de desarrollo web."
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div>
            <p className="eyebrow">Formación</p>
            <AnimatedTitle className="mt-4 text-[clamp(2rem,4.6vw,3.2rem)]">
              Formación y aprendizaje continuo
            </AnimatedTitle>
            <div className="mt-8 space-y-6">
              {education.map((item) => (
                <Reveal key={item.id}>
                  <article className="border-t border-line pt-5">
                    <h3 className="text-xl font-extrabold">{item.title}</h3>
                    <p className="mt-1 text-sm text-accent">{item.detail}</p>
                    <p className="mt-2 leading-7 muted">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
