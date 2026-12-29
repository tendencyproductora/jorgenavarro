import Link from "next/link";
import { profile } from "@/data/profile";
import { currentYear } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="container-jn grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="display text-3xl">
            JN · {profile.name}
          </p>
          <p className="mt-3 muted">Desarrollo web con visión comercial.</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="link-underline" href="/">
                Sobre mí
              </Link>
            </li>
            <li>
              <Link className="link-underline" href="/habilidades">
                Habilidades
              </Link>
            </li>
            <li>
              <Link className="link-underline" href="/trabajos">
                Trabajos realizados
              </Link>
            </li>
            <li>
              <Link className="link-underline" href="/contacto">
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-2 text-sm">
          <a className="link-underline block" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a
            className="link-underline block"
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {profile.phone}
          </a>
          <a className="link-underline block" href={profile.cvPath} download>
            Descargar CV
          </a>
        </div>
      </div>
      <div className="container-jn flex flex-col gap-2 border-t border-line py-6 text-xs muted md:flex-row md:items-center md:justify-between">
        <p>© {currentYear()} Jorge Navarro</p>
        <p>Diseñado y desarrollado por Jorge Navarro con Next.js y herramientas de inteligencia artificial.</p>
      </div>
    </footer>
  );
}
