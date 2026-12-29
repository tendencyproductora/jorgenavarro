"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { useEffect, useRef } from "react";
import { images } from "@/data/images";
import { profile } from "@/data/profile";
import { gsap, prefersReducedMotion, registerGsap } from "@/lib/gsap";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    registerGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-hello", { y: 24, opacity: 0, duration: 0.45 })
        .from(
          ".hero-line",
          { y: 70, rotateX: -55, opacity: 0, duration: 0.8, stagger: 0.1 },
          "-=0.2",
        )
        .from(".hero-photo", { clipPath: "inset(12% 12% 12% 12%)", opacity: 0, duration: 0.8 }, "-=0.55")
        .from(".hero-copy", { y: 24, opacity: 0, duration: 0.5 }, "-=0.4")
        .from(".hero-actions > *", { y: 18, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.25");
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] bg-accent xl:block" />
      <div className="pointer-events-none absolute right-[18%] top-0 hidden h-full w-24 origin-top -skew-x-12 bg-bg xl:block" />
      <div className="container-jn relative grid min-h-[100svh] items-center gap-10 py-16 xl:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
        <div className="min-w-0 pr-4">
          <p className="hero-hello eyebrow">{profile.hero.greeting}</p>
          <h1 className="display mt-5 text-[clamp(1.85rem,4.3vw,3.15rem)]">
            {profile.hero.titleLines.map((line) => (
              <span key={line} className="hero-line block overflow-hidden whitespace-nowrap">
                {line === profile.hero.highlight ? (
                  <span className="text-accent">{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>
          <p className="hero-copy mt-6 max-w-xl text-base leading-7 muted md:text-lg">
            {profile.hero.description}
          </p>
          <div className="hero-actions mt-8 flex flex-wrap gap-3">
            <Link href="/trabajos" className="btn btn-primary">
              Ver mis trabajos
              <ArrowUpRight className="arrow" size={16} />
            </Link>
            <a href={profile.cvPath} className="btn btn-ghost" download>
              Descargar CV
              <Download size={16} />
            </a>
          </div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] muted">
            {profile.locationShort}
          </p>
        </div>
        <div className="hero-photo relative z-10 mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden bg-elev shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
            <Image
              src={images.profile.hero}
              alt="Jorge Navarro, desarrollador web en Mendoza."
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 hidden bg-bg px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-accent md:block">
            WordPress · SEO · Ads
          </div>
        </div>
      </div>
    </section>
  );
}
