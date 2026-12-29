"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Download, Mail, User, Wrench } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Sobre mí", icon: User, number: "01" },
  { href: "/habilidades", label: "Habilidades", icon: Wrench, number: "02" },
  { href: "/trabajos", label: "Trabajos realizados", icon: Briefcase, number: "03" },
  { href: "/contacto", label: "Contacto", icon: Mail, number: "04" },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="no-print fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex lg:flex-col lg:items-center lg:gap-3">
      <Link
        href="/"
        className="mb-3 grid h-14 w-14 place-items-center bg-elev text-sm font-extrabold tracking-tight"
        aria-label="Ir al inicio, Jorge Navarro"
      >
        JN<span className="ml-0.5 inline-block h-1.5 w-1.5 bg-accent" />
      </Link>
      {items.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "nav-link group relative grid h-14 w-14 place-items-center bg-elev text-text transition-colors",
              active && "bg-accent text-black",
            )}
            aria-current={active ? "page" : undefined}
            aria-label={`${item.number} ${item.label}`}
          >
            <Icon size={20} />
            <span className="pointer-events-none absolute left-[4.4rem] whitespace-nowrap bg-elev px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-text opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {item.number} · {item.label}
            </span>
          </Link>
        );
      })}
      <a
        href={profile.cvPath}
        className="btn btn-primary mt-3 h-14 w-14 min-h-0 p-0"
        aria-label="Descargar CV"
        download
      >
        <Download size={18} />
      </a>
    </aside>
  );
}
