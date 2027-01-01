"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  ensureEsPartnerTag,
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
} from "@/lib/amazon-creators-client";

interface StarDjProduct {
  id: string;
  name: string;
  badge: string;
  category: string;
  spec: string;
  queryES: string;
  queryUS: string;
  articleSlug: string;
}

const STAR_DJ_PRODUCTS: StarDjProduct[] = [
  {
    id: "ddj-flx4",
    name: "Pioneer DJ DDJ-FLX4",
    badge: "Nº 1 Iniciación",
    category: "Controladora 2 Canales",
    spec: "Rekordbox y Serato · USB-C · Smart CFX",
    queryES: "Pioneer DJ DDJ-FLX4 controladora",
    queryUS: "Pioneer DJ DDJ-FLX4 DJ controller",
    articleSlug: "pioneer-ddj-flx4-analisis",
  },
  {
    id: "sennheiser-hd-25",
    name: "Sennheiser HD 25",
    badge: "Estándar de Cabina",
    category: "Auriculares DJ",
    spec: "120 dB SPL · 70 Ω · 140 g reparables",
    queryES: "Sennheiser HD 25 auriculares DJ",
    queryUS: "Sennheiser HD 25 DJ headphones",
    articleSlug: "sennheiser-hd-25-analisis",
  },
  {
    id: "pioneer-dm-40d",
    name: "Pioneer DJ DM-40D",
    badge: "Monitores Top Ventas",
    category: "Monitores Activos 4\"",
    spec: "Modo DJ / Producción · Clase D · RCA",
    queryES: "Pioneer DJ DM-40D monitores",
    queryUS: "Pioneer DJ DM-40D DJ monitors",
    articleSlug: "pioneer-dm-40d-analisis",
  },
  {
    id: "denon-sc-live-4",
    name: "Denon DJ SC LIVE 4",
    badge: "Standalone 4 Canales",
    category: "Todo en Uno sin PC",
    spec: "Engine DJ Wi-Fi · Altavoces · Salidas XLR",
    queryES: "Denon DJ SC LIVE 4",
    queryUS: "Denon DJ SC LIVE 4 standalone",
    articleSlug: "denon-dj-sc-live-4-analisis",
  },
];

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveProduct | null>>({});
  const [loading, setLoading] = useState(false);

  const pubSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;
    setLoading(true);
    fetchAmazonBundle({
      searchQueries: STAR_DJ_PRODUCTS.map((p) => p.queryES),
    })
      .then((res) => {
        if (cancelled) return;
        const next: Record<string, AmazonLiveProduct | null> = {};
        for (const p of STAR_DJ_PRODUCTS) {
          const hits = res.searches[p.queryES] || [];
          next[p.id] = hits[0] || null;
        }
        setLiveMap(next);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const fetchedLabel = useMemo(() => {
    if (region !== "ES") return "";
    const first = Object.values(liveMap).find((it) => it && it.price_display && it.fetched_at);
    return first ? formatAmazonFetchedAt(first.fetched_at) : "";
  }, [liveMap, region]);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-b border-[#100d0c]/12 bg-white py-16 sm:py-20"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Equipos DJ Estrella · Vitrina Amazon
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
              Los 4 pilares de cabina en Amazon.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#100d0c]/78">
              Selección editorial de los equipos más recomendados de nuestra guía: controladora de
              iniciación, auriculares de cabina, monitores activos y sistema autónomo de 4 canales.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#f5ede8] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 Amazon España
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 US·LATAM
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_DJ_PRODUCTS.map((prod) => {
            const live = region === "ES" ? liveMap[prod.id] || null : null;
            const liveImg = live?.image_large_url || live?.image_medium_url || null;
            const liveUrl = live
              ? ensureEsPartnerTag(live.detail_page_url, live.asin)
              : null;
            const showEsPrice = Boolean(region === "ES" && live && live.price_display);

            return (
              <article
                key={prod.id}
                className="flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-[#faf5f2] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {prod.badge}
                    </span>
                    {region === "ES" && live?.in_stock && !live?.is_out_of_stock && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {region === "ES" && live?.is_out_of_stock && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  {/* White-framed HD Product Photo */}
                  <div className="mt-3 flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3">
                    {region === "ES" && liveImg ? (
                      <img
                        src={liveImg}
                        alt={prod.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : loading && region === "ES" ? (
                      <span className="font-mono text-[11px] font-bold text-[#100d0c]/40">
                        Consultando Amazon.es...
                      </span>
                    ) : (
                      <div className="text-center">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                          {prod.category}
                        </span>
                        <span className="mt-1 block text-sm font-black text-[#100d0c]/70">
                          {prod.name}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0a2a9c]">
                    {prod.category}
                  </p>
                  <h3 className="mt-1 text-lg font-black leading-snug text-[#100d0c]">
                    {prod.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-[#100d0c]/70">{prod.spec}</p>

                  {/* STRICT HYBRID PRICE DISPLAY */}
                  {showEsPrice && live && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-black text-[#100d0c]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="text-xs font-semibold text-[#100d0c]/45 line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-2.5 border-t border-[#100d0c]/10 pt-3.5">
                  <AmazonButton
                    queryES={prod.queryES}
                    queryUS={prod.queryUS}
                    liveUrl={liveUrl}
                    liveAsin={live?.asin || null}
                    regionOverride={region}
                    label={showEsPrice ? "Ver oferta en Amazon" : "Consultar en Amazon"}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-all hover:bg-[#a90c15]"
                  />
                  {pubSet.has(prod.articleSlug) && (
                    <Link
                      href={`/${prod.articleSlug}/`}
                      className="block text-center text-xs font-black text-[#0a2a9c] hover:text-[#c8101a]"
                    >
                      Leer análisis técnico →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {fetchedLabel && (
          <p className="mt-4 text-right font-mono text-[11px] text-[#100d0c]/55">
            Precios y disponibilidad de Amazon.es consultados el {fetchedLabel}. Sujetos a
            cambios. Enlaces de afiliado sin coste adicional para ti.
          </p>
        )}
      </div>
    </section>
  );
}
