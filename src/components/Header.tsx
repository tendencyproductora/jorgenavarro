"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Sobre mí" },
  { href: "/habilidades", label: "Habilidades" },
  { href: "/trabajos", label: "Trabajos realizados" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "site-header no-print sticky top-0 z-50 border-b border-transparent transition-colors lg:hidden",
        scrolled && "border-line bg-[rgba(11,12,9,0.88)] backdrop-blur-md",
      )}
    >
      <div className="container-jn flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-extrabold">
          <span className="grid h-10 w-10 place-items-center bg-elev text-sm">
            JN<span className="ml-0.5 inline-block h-1.5 w-1.5 bg-accent" />
          </span>
          <span>Jorge Navarro</span>
        </Link>
        <div className="flex items-center gap-2">
          <a href={profile.cvPath} className="btn btn-primary min-h-10 px-3 text-xs" download>
            <Download size={14} />
            CV
          </a>
          <button
            type="button"
            className="icon-btn grid h-10 w-10 place-items-center bg-elev"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-menu" className="border-t border-line bg-bg px-5 py-6">
          <ul className="flex flex-col gap-4">
            {items.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block text-2xl font-extrabold",
                    pathname === item.href ? "text-accent" : "text-text",
                  )}
                >
                  0{index + 1} {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
