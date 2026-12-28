import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo de páginas principales, categorías y guías activas publicadas en MiMesaDeDJ.com.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <div className="rounded-[2rem] bg-[#100d0c] p-7 text-[#ece0d8] sm:p-10">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-xs font-bold uppercase text-white">
            Índice HTML Rastrearable
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-base text-[#ece0d8]/80">
            Acceso directo a la portada, configurador interactivo de cabina DJ, las 8 categorías y
            las {published.length} publicaciones actualmente activas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#100d0c]/12 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Páginas Principales y Legales</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Inicio — {SITE_DOMAIN}</Link></li>
              <li><Link href="/configurador/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Configurador Interactivo de Cabina DJ</Link></li>
              <li><Link href="/guias/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Todas las Guías y Comparativas</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Propietario Legal: CARLOS EDEN LINGAN BORJA</Link></li>
              <li><Link href="/sobre-nosotros/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Sobre Nosotros y Metodología</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="font-bold text-[#0a2a9c] hover:text-[#c8101a]">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#100d0c]/12 bg-white p-6">
            <h2 className="text-xl font-black text-[#100d0c]">Las 8 Categorías de Equipamiento DJ</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="font-bold text-[#0a2a9c] hover:text-[#c8101a]"
                  >
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-8">
          {CLUSTERS.map((c) => {
            const list = published.filter((a) => a.cluster === c.id);
            if (list.length === 0) return null;
            return (
              <div key={c.id} className="rounded-3xl border border-[#100d0c]/12 bg-white p-6">
                <h2 className="text-xl font-black text-[#100d0c]">
                  {c.icon} {c.name} ({list.length})
                </h2>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
