import Image from "next/image";
import { images } from "@/data/images";
import { profile, whatsappUrl } from "@/data/profile";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contacto | Jorge Navarro",
  description:
    "Contactá a Jorge Navarro para colaborar en desarrollo web, SEO, mantenimiento o una oportunidad laboral. Mendoza, Argentina.",
  path: "/contacto",
});

export default function ContactPage() {
  return (
    <section className="section-pad">
      <div className="container-jn grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">04 · Contacto</p>
          <h1 className="display mt-4 max-w-3xl text-[clamp(2.2rem,7vw,4.6rem)]">
            Hablemos de tu próximo proyecto.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 muted">
            Estoy disponible para colaborar con agencias, empresas y equipos que necesiten
            desarrollar, mejorar o mantener sus soluciones web.
          </p>
          <div className="mt-10 grid gap-4">
            <a href={`mailto:${profile.email}`} className="min-w-0 border border-line p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                Correo electrónico
              </p>
              <p className="mt-3 text-xl font-extrabold">{profile.email}</p>
            </a>
            <a
              href={whatsappUrl(profile.whatsappMessages.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 border border-line p-6"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">WhatsApp</p>
              <p className="mt-3 text-xl font-extrabold">{profile.phone}</p>
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(profile.whatsappMessages.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Escribirme por WhatsApp
            </a>
            <a
              href={whatsappUrl(profile.whatsappMessages.hire)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Quiero contratarte
            </a>
            <a
              href={whatsappUrl(profile.whatsappMessages.job)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Quiero conversar sobre una oportunidad laboral
            </a>
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] muted">
            {profile.locationShort}
          </p>
        </div>
        <div className="relative min-h-[28rem] overflow-hidden bg-elev">
          <Image
            src={images.profile.hero}
            alt="Jorge Navarro, desarrollador web en Mendoza."
            fill
            unoptimized
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </div>
    </section>
  );
}
