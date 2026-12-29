import Image from "next/image";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { images } from "@/data/images";
import { profile } from "@/data/profile";
import { getPublishedClientProjects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { absoluteUrl, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Currículum | Jorge Navarro",
  description:
    "Currículum online de Jorge Navarro, desarrollador web en Mendoza con experiencia en WordPress, WooCommerce, SEO y Google Ads.",
  path: "/cv",
});

export default function CvPage() {
  const projects = getPublishedClientProjects().slice(0, 10);
  const seo = skillCategories.find((item) => item.id === "seo");
  const ads = skillCategories.find((item) => item.id === "ads");

  return (
    <article className="cv-page bg-white text-[#111] print:bg-white">
      <div className="mx-auto max-w-[860px] px-6 py-12">
        <div className="no-print mb-8 flex flex-wrap gap-3">
          <a href={profile.cvPath} className="btn btn-primary" download>
            Descargar PDF
          </a>
          <a href={absoluteUrl("/trabajos")} className="btn border border-[#ddd] text-[#111]">
            Ver portfolio completo
          </a>
        </div>

        <header className="grid gap-6 border-b border-[#ddd] pb-8 sm:grid-cols-[1fr_auto] sm:items-start">
          <div>
            <h1 className="text-4xl font-extrabold">{profile.name}</h1>
            <p className="mt-2 text-lg font-semibold">Desarrollador Web</p>
            <p className="mt-1">WordPress | WooCommerce | SEO | Google Ads</p>
            <ul className="mt-4 space-y-1 text-sm">
              <li>{profile.location}</li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                Portfolio: <a href={absoluteUrl("/trabajos")}>{absoluteUrl("/trabajos")}</a>
              </li>
              <li>
                Sitio: <a href={absoluteUrl("/")}>{absoluteUrl("/")}</a>
              </li>
            </ul>
          </div>
          <div className="cv-photo relative h-40 w-32 overflow-hidden">
            <Image
              src={images.profile.about}
              alt="Jorge Navarro"
              fill
              unoptimized
              sizes="128px"
              className="object-cover object-center"
            />
          </div>
        </header>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">PERFIL PROFESIONAL</h2>
          <p className="mt-3 leading-7">
            Desarrollador web con 25 años de experiencia digital en la implementación,
            administración y optimización de sitios web para agencias, empresas y profesionales
            independientes.
          </p>
          <p className="mt-3 leading-7">
            Especializado en WordPress, WooCommerce y posicionamiento orgánico, con conocimientos en
            Google Ads y estrategias de captación digital.
          </p>
          <p className="mt-3 leading-7">
            Experiencia trabajando con equipos de diseño y marketing, implementando proyectos desde
            prototipos gráficos y gestionando entornos de alojamiento web, migraciones y
            recuperación de sitios.
          </p>
          <p className="mt-3 leading-7">
            Actualmente desarrollo también soluciones digitales mediante herramientas de
            inteligencia artificial, Next.js, Sanity y Supabase.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">EXPERIENCIA EN AGENCIAS</h2>
          {experience
            .filter((item) => item.id !== "freelance")
            .map((item) => (
              <div key={item.id} className="mt-4">
                <h3 className="font-bold">
                  {item.company} · {item.location}
                </h3>
                <p className="text-sm">{item.role}</p>
                <p className="mt-2 leading-7">{item.summary}</p>
              </div>
            ))}
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">EXPERIENCIA INDEPENDIENTE</h2>
          {experience
            .filter((item) => item.id === "freelance")
            .map((item) => (
              <div key={item.id} className="mt-4">
                <h3 className="font-bold">
                  Profesional independiente · {item.location}
                </h3>
                <p className="text-sm">{item.role}</p>
                <p className="mt-2 leading-7">{item.summary}</p>
              </div>
            ))}
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">COMPETENCIAS TÉCNICAS</h2>
          <p className="mt-3 leading-7">
            WordPress, Elementor, Divi, WPBakery, Gutenberg, HTML, CSS, diseño responsive,
            WooCommerce, hosting, migraciones y recuperación de sitios.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">SEO Y PUBLICIDAD DIGITAL</h2>
          <p className="mt-3 leading-7">{seo?.items.slice(0, 12).join(" · ")}</p>
          <p className="mt-3 leading-7">{ads?.items.join(" · ")}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">HERRAMIENTAS Y TECNOLOGÍAS</h2>
          <p className="mt-3 leading-7">
            WordPress, WooCommerce, Google Search Console, Google Analytics, Google Keyword Planner,
            cPanel, Hostinger, Cloudflare, GitHub, Next.js, Vercel, Cursor, ChatGPT, Photoshop,
            Illustrator, Figma y Asana.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">FORMACIÓN</h2>
          {education.map((item) => (
            <div key={item.id} className="mt-3">
              <h3 className="font-bold">{item.title}</h3>
              <p className="leading-7">{item.text}</p>
            </div>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-extrabold tracking-[0.16em]">
            SELECCIÓN DE TRABAJOS REALIZADOS
          </h2>
          <ul className="mt-3 space-y-1">
            {projects.map((project) => (
              <li key={project.id}>
                <a href={project.url}>{project.name}</a> — {project.url}
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Portfolio completo:{" "}
            <a href={absoluteUrl("/trabajos")}>{absoluteUrl("/trabajos")}</a>
          </p>
          <p className="mt-2">
            Currículum online: <a href={absoluteUrl("/cv")}>{absoluteUrl("/cv")}</a>
          </p>
        </section>
      </div>
    </article>
  );
}
