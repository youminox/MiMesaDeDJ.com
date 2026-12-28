import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-32 sm:py-40">
      <div className="wrap max-w-2xl text-center space-y-6">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#c8101a]">
          Error 404 · Pista no encontrada
        </p>
        <h1 className="ravel-h text-5xl sm:text-7xl">Sin señal aquí.</h1>
        <p className="text-base leading-relaxed text-[#100d0c]/80">
          La guía o ficha de equipamiento que buscas no existe o cambió de ubicación. Vuelve a la
          portada o calcula tu cabina ideal en el configurador.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link href="/" className="btn">
            Ir al inicio
          </Link>
          <Link href="/configurador/" className="more">
            Abrir configurador DJ
          </Link>
        </div>
      </div>
    </section>
  );
}
