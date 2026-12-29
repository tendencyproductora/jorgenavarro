"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion, registerGsap, SplitText } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  as?: "h1" | "h2" | "h3";
  children: string;
  className?: string;
  delay?: number;
};

export function AnimatedTitle({
  as = "h2",
  children,
  className,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    registerGsap();

    const split = new SplitText(el, { type: "lines,words", linesClass: "split-line" });
    split.lines.forEach((line) => {
      (line as HTMLElement).style.overflow = "hidden";
      (line as HTMLElement).style.display = "block";
    });

    const ctx = gsap.context(() => {
      gsap.from(split.words, {
        y: 56,
        rotateX: -50,
        opacity: 0,
        duration: 0.85,
        stagger: 0.06,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    }, el);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [children, delay]);

  const Tag = as;
  return (
    <Tag ref={ref} className={cn("display", className)}>
      {children}
    </Tag>
  );
}
