"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { domainFromUrl } from "@/lib/utils";

type Props = {
  name: string;
  url: string;
  coverImage?: string;
  fullImage?: string;
  onOpenPreview?: () => void;
};

export function ProjectPreview({
  name,
  url,
  coverImage,
  fullImage,
  onOpenPreview,
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const timer = useRef<number | null>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);
  const [offset, setOffset] = useState(0);
  const [duration, setDuration] = useState(8);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const measure = () => {
    const viewport = viewportRef.current;
    const image = imageRef.current;
    if (!viewport || !image) return;
    const distance = Math.max(0, image.clientHeight - viewport.clientHeight);
    setOffset(distance);
    setDuration(Math.min(18, Math.max(6, distance / 90)));
  };

  const start = () => {
    if (prefersReducedMotion() || window.matchMedia("(hover: none)").matches) return;
    timer.current = window.setTimeout(() => {
      measure();
      setActive(true);
    }, 300);
  };

  const stop = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setActive(false);
  };

  const src = near && fullImage ? fullImage : coverImage;

  return (
    <div
      className="preview-frame"
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      <div className="preview-bar">
        <div className="preview-dots" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <p className="min-w-0 flex-1 truncate font-mono text-[11px] muted">
          {domainFromUrl(url)}
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar ${name}`}
          className="text-muted hover:text-accent"
        >
          <ExternalLink size={14} />
        </a>
      </div>
      <div ref={viewportRef} className="preview-viewport">
        {src && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imageRef}
            src={src}
            alt={`Captura del sitio ${name}`}
            className="preview-shot"
            style={{
              transform: active ? `translateY(-${offset}px)` : "translateY(0)",
              transition: active
                ? `transform ${duration}s linear`
                : "transform 0.7s ease",
            }}
            onLoad={measure}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="grid h-full place-items-center px-6 text-center">
            <div>
              <p className="display text-3xl">{name}</p>
              <p className="mt-2 font-mono text-xs muted">{domainFromUrl(url)}</p>
            </div>
          </div>
        )}
      </div>
      {onOpenPreview ? (
        <button
          type="button"
          className="w-full border-t border-line py-2 text-xs font-bold uppercase tracking-[0.14em] text-accent md:hidden"
          onClick={onOpenPreview}
        >
          Vista previa
        </button>
      ) : null}
    </div>
  );
}
