import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelDjScrollFilm from "@/components/home/RavelDjScrollFilm";
import RavelDjCabinasSection from "@/components/home/RavelDjCabinasSection";
import DJBoothConfigurator from "@/components/DJBoothConfigurator";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Configurador de Cabina DJ y Equipamiento en Español`,
  description:
    "Calcula el presupuesto exacto para montar tu cabina de DJ según tu nivel, eventos y espacio. Análisis y comparativas reales de Pioneer DJ, AlphaTheta, Hercules, Numark, Denon DJ y Roland en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Configurador de Cabina DJ y Comparativas Reales`,
    description:
      "Monta tu mesa de DJ sin errores de compatibilidad ni gastos innecesarios. Configurador interactivo y reseñas honestas de equipos DJ en Amazon ES y US.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cuánto cuesta montar una cabina de DJ decente desde cero?",
    a: "Para practicar en casa con una controladora fiable de 2 canales (Pioneer DJ DDJ-FLX4 o Hercules Inpulse 300/500), auriculares cerrados (HDJ-CUE1) y monitores de 4–5 pulgadas (Pioneer DM-40D/DM-50D), el presupuesto realista oscila entre 450 y 700 €/$. Para eventos móviles con PA de 12 pulgadas e iluminación LED DMX, la inversión parte desde 1.400–2.200 €/$.",
  },
  {
    q: "¿Qué controladora DJ conviene más para principiantes: Pioneer DDJ-FLX4 o Hercules Inpulse 500?",
    a: "La Pioneer DJ DDJ-FLX4 destaca porque replica el diseño estándar de club y desbloquea Rekordbox y Serato DJ Lite con conexión USB-C. La Hercules DJControl Inpulse 500 sobresale en construcción metálica, patas retráctiles, guías visuales de beatmatch y salidas Jack TRS balanceadas además de RCA.",
  },
  {
    q: "¿Puedo conectar cualquier controladora DJ directamente a altavoces PA de eventos?",
    a: "Si tu controladora solo tiene salida RCA no balanceada (como DDJ-FLX4 o Mixtrack Pro FX), debes evitar tiradas de cable largas (>3–5 m) para no captar zumbidos. Para eventos móviles añade una caja directa pasiva (DI Box) o elige una controladora/autónomo con salidas XLR balanceadas (DDJ-FLX10, Denon SC LIVE 4, XDJ-RX3).",
  },
  {
    q: "¿Qué software DJ elegir hoy: Rekordbox, Serato DJ, VirtualDJ o Engine DJ?",
    a: "Elige Rekordbox si tu meta es pinchar con USB en cabinas de club (CDJ/XDJ); Serato DJ Pro si priorizas scratch, open format y Stems de baja latencia; VirtualDJ si buscas máxima compatibilidad de hardware y separación de Stems avanzada; y Engine DJ si prefieres sistemas autónomos Denon/Numark sin ordenador.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed DJ Film (700svh) + Fixed Vinyl Rail */}
      <RavelDjScrollFilm />

      {/* 2. Ravel-Style 2-Row Setup Showcase + Self-Drawing Red XLR Audio Cable */}
      <RavelDjCabinasSection />

      {/* 3. Interactive DJ Booth Budget & Gear Configurator */}
      <DJBoothConfigurator publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon Creators ES Flagship DJ Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Equipos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los análisis comerciales clave de nuestra plataforma: rankings por categoría y
                  pruebas técnicas profundas de los modelos más vendidos de Pioneer DJ,
                  AlphaTheta, Hercules, Denon DJ, Sennheiser y KRK en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic DJ Equipment Silos / Categories */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-white py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura de Silos · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora por eslabón de cabina.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Cada categoría reúne sus rankings pilares, análisis de modelos concretos,
              comparativas cara a cara y guías prácticas de configuración y conexión.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/categoria/${cluster.id}/`}
                data-reveal=""
                className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{cluster.icon}</span>
                    <span className="rounded-full bg-[#100d0c] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                      {countByCluster.get(cluster.id) || 0} guías
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-black tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {cluster.shortName}
                  </h3>
                  <p className="mt-2 text-xs font-mono text-[#0a2a9c]">{cluster.badge}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/78">
                    {cluster.description}
                  </p>
                </div>
                <p className="mt-5 text-xs font-black text-[#c8101a]">Explorar categoría →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trending Informational Guides (Google Trends) */}
      {featuredInfos.length > 0 && (
        <section
          id="tendencias"
          className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Aprendizaje, Conexiones y Tendencias DJ
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
                  Guías técnicas sin relleno.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#100d0c]/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0a2a9c] hover:shadow-md"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                      Guía Técnica · {art.readTime}
                    </span>
                    <h3 className="mt-2 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/75">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. E-E-A-T Methodology + Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full bg-[#7a4a00] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Metodología Editorial E-E-A-T
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">Cómo evaluamos cada cabina.</h2>
            <p className="text-base leading-relaxed text-[#100d0c]/80">
              No copiamos fichas comerciales: auditamos conectividad real (XLR, TRS, RCA, Phono,
              USB-C), compatibilidad con Rekordbox, Serato, VirtualDJ y Engine DJ, relación
              presión sonora/peso y disponibilidad real en Amazon España y Amazon USA/Latam.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Nuestra metodología
              </Link>
              <Link href="/carlos-eden-lingan-borja/" className="more">
                Dirección editorial
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={faq.q}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                  <span>{faq.q}</span>
                  <span className="text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
