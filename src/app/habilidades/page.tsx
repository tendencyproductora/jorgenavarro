import { SkillsBoard } from "@/components/SkillsBoard";
import { TechMarquee } from "@/components/TechMarquee";
import { skillsIntro } from "@/data/skills";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Habilidades y herramientas | Jorge Navarro",
  description:
    "Conocimientos de Jorge Navarro en WordPress, WooCommerce, SEO, Google Ads, hosting, soporte web y desarrollo asistido por inteligencia artificial.",
  path: "/habilidades",
});

export default function SkillsPage() {
  return (
    <>
      <section className="section-pad">
        <div className="container-jn">
          <p className="eyebrow">02 · Habilidades</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(1.9rem,6.4vw,4.4rem)]">{skillsIntro.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 muted">{skillsIntro.subtitle}</p>
          <div className="mt-14">
            <SkillsBoard />
          </div>
        </div>
      </section>
      <TechMarquee />
    </>
  );
}
