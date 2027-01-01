"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  ensureEsPartnerTag,
  fetchAmazonSearch,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  liveItem?: AmazonLiveProduct | null;
  alternatives?: AmazonLiveProduct[];
  variations?: AmazonLiveVariation[];
  variationDimensions?: string[];
  loadingLive?: boolean;
  regionOverride?: AmazonRegion;
}

export default function AmazonProductCard({
  product,
  index,
  liveItem = null,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  loadingLive = false,
  regionOverride,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [extraAlternatives, setExtraAlternatives] = useState<AmazonLiveProduct[]>([]);

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setDetectedRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const region = regionOverride || detectedRegion;
  const isEsLive = region === "ES" && Boolean(liveItem);

  const selectedVariation =
    isEsLive && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const activeAsin = selectedVariation?.asin || liveItem?.asin || product.asinES || null;
  const activeUrl =
    isEsLive
      ? ensureEsPartnerTag(
          selectedVariation?.detail_page_url || liveItem?.detail_page_url,
          activeAsin || undefined
        )
      : null;
  const activeImage =
    isEsLive
      ? selectedVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;

  const activePriceDisplay = isEsLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isEsLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isEsLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isEsLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isEsLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImage]);

  // Automatic in-stock alternatives fallback via SearchItems when out of stock in ES
  useEffect(() => {
    if (!isEsLive || !activeOutOfStock) return;
    const validPassed = alternatives.filter((a) => a.in_stock && a.asin !== activeAsin);
    if (validPassed.length > 0) return;
    let cancelled = false;
    fetchAmazonSearch(product.queryES, 4).then((res) => {
      if (cancelled) return;
      const filtered = res.filter((a) => a.in_stock && a.asin !== activeAsin).slice(0, 3);
      setExtraAlternatives(filtered);
    });
    return () => {
      cancelled = true;
    };
  }, [isEsLive, activeOutOfStock, alternatives, activeAsin, product.queryES]);

  const displayedAlternatives = (
    alternatives.filter((a) => a.in_stock && a.asin !== activeAsin).length > 0
      ? alternatives.filter((a) => a.in_stock && a.asin !== activeAsin)
      : extraAlternatives
  ).slice(0, 3);

  const fetchedLabel =
    isEsLive && activePriceDisplay && liveItem?.fetched_at
      ? formatAmazonFetchedAt(liveItem.fetched_at)
      : "";

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/35 hover:shadow-lg sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* HD Product Image in clean white frame (ES Live) */}
        {isEsLive && activeImage && !imgFailed ? (
          <a
            href={activeUrl || "#"}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 transition-transform duration-300 hover:scale-[1.02] sm:h-44 sm:w-44"
            aria-label={`Ver ${product.name} en Amazon.es`}
          >
            <img
              src={activeImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        ) : loadingLive && region === "ES" ? (
          <div className="flex h-44 w-full shrink-0 animate-pulse items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-[#faf5f2] sm:w-44">
            <span className="font-mono text-[11px] font-bold text-[#100d0c]/45">
              Cargando foto...
            </span>
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 text-xs font-bold text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {isEsLive && activeInStock && !activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
                {isEsLive && activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    Temporalmente sin stock
                  </span>
                )}
              </div>
              <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                {product.name}
              </h3>
              <p className="text-sm font-semibold text-[#0a2a9c]">
                Ideal para:{" "}
                <span className="font-semibold text-[#100d0c]/80">{product.bestFor}</span>
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/70 p-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setUserAmazonRegion("ES")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  region === "ES"
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                🇪🇸 ES
              </button>
              <button
                type="button"
                onClick={() => setUserAmazonRegion("US")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  region === "US"
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                🌎 US·LATAM
              </button>
            </div>
          </div>

          {/* Live Price Block — STRICT HYBRID MODE: ONLY ES + live + price_display */}
          {isEsLive && activePriceDisplay && (
            <div className="mt-3 flex flex-wrap items-baseline gap-2.5 rounded-2xl border border-emerald-900/10 bg-[#faf5f2] px-4 py-2.5">
              <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
              <span className="ml-auto font-mono text-[10px] font-bold uppercase tracking-wide text-[#100d0c]/55">
                Amazon.es en vivo
              </span>
            </div>
          )}

          {/* Interactive GetVariations Selector */}
          {isEsLive && variations.length > 1 && (
            <div className="mt-3.5 space-y-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
                {variationDimensions.length > 0
                  ? `Opciones disponibles (${variationDimensions.join(" / ")})`
                  : "Variantes disponibles en Amazon.es"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {variations.map((v) => {
                  const isActive = (selectedVariation?.asin || liveItem?.asin) === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                        isActive
                          ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8]"
                          : "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]"
                      }`}
                    >
                      <span className="max-w-[160px] truncate">{v.label}</span>
                      {v.price_display && (
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? "text-[#ff9da2]" : "text-[#0a2a9c]"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Amber Out-of-Stock Alert + Automatic In-Stock Alternatives */}
      {isEsLive && activeOutOfStock && (
        <div className="mt-4 rounded-2xl border border-amber-400/60 bg-amber-50 p-4">
          <p className="text-xs font-black uppercase tracking-wider text-amber-900">
            ⚠️ Temporalmente sin stock en Amazon.es
          </p>
          <p className="mt-1 text-xs leading-relaxed text-amber-900/85">
            Este equipo figura sin disponibilidad inmediata ahora mismo. Puedes comprobar otros
            vendedores en Amazon o revisar estas alternativas equivalentes disponibles en stock:
          </p>
          {displayedAlternatives.length > 0 && (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {displayedAlternatives.map((alt) => {
                const altUrl =
                  ensureEsPartnerTag(alt.detail_page_url, alt.asin) ||
                  `https://www.amazon.es/dp/${alt.asin}?tag=charlielingan-21`;
                return (
                  <a
                    key={alt.asin}
                    href={altUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-all hover:border-[#c8101a]"
                  >
                    {(alt.image_medium_url || alt.image_large_url) && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                        <img
                          src={alt.image_medium_url || alt.image_large_url || ""}
                          alt={alt.title || "Alternativa DJ"}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#100d0c]">
                        {alt.title || alt.asin}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5">
                        {alt.price_display && (
                          <span className="font-mono text-xs font-black text-[#c8101a]">
                            {alt.price_display}
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-emerald-700">✓ En stock</span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-[#100d0c]/10 bg-[#faf5f2] px-2.5 py-1 font-mono text-xs text-[#100d0c]/85"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-4 text-[15px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#c8101a]/15 bg-[#c8101a]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <div className="space-y-0.5">
          <span className="block text-xs font-semibold text-[#100d0c]/60">
            Enlace verificado de afiliado Amazon · Sin coste extra para ti
          </span>
          {fetchedLabel && (
            <span className="block font-mono text-[10px] text-[#100d0c]/50">
              Precio y disponibilidad en Amazon.es consultados el {fetchedLabel}. Sujetos a cambios.
            </span>
          )}
        </div>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          liveUrl={activeUrl}
          liveAsin={activeAsin}
          regionOverride={region}
          label={
            isEsLive && activePriceDisplay
              ? `Comprar por ${activePriceDisplay}`
              : "Consultar precio en Amazon"
          }
        />
      </div>
    </article>
  );
}
