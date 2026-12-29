import { techStrip } from "@/data/skills";

export function TechMarquee() {
  const loop = [...techStrip, ...techStrip];
  return (
    <div className="tech-marquee" aria-label="Tecnologías y herramientas">
      <div className="tech-track">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-mono text-xs uppercase tracking-[0.18em] text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
