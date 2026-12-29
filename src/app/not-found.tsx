import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-jn">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.2rem,7vw,4.6rem)]">Esta página no existe.</h1>
        <p className="mt-6 max-w-xl leading-7 muted">
          El enlace puede haber cambiado o la dirección no es correcta. Podés volver al inicio o
          revisar los trabajos realizados.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Ir al inicio
          </Link>
          <Link href="/trabajos" className="btn btn-ghost">
            Ver trabajos
          </Link>
        </div>
      </div>
    </section>
  );
}
