"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  ensureEsPartnerTag,
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct, TransactionalSubtype } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  subtype?: TransactionalSubtype | null;
}

export default function AmazonLiveComparisonBlock({
  products,
  subtype,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [loadingLive, setLoadingLive] = useState(false);
  const [itemsByKey, setItemsByKey] = useState<Record<string, AmazonLiveProduct | null>>({});
  const [alternativesByKey, setAlternativesByKey] = useState<
    Record<string, AmazonLiveProduct[]>
  >({});
  const [primaryVariations, setPrimaryVariations] = useState<{
    asin: string;
    dimensions: string[];
    variations: AmazonLiveVariation[];
  } | null>(null);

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

  const productsSignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}:${p.queryES}`).join("|"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) return;

    let cancelled = false;
    setLoadingLive(true);

    const asins = products.map((p) => p.asinES || "").filter(Boolean);
    const searchQueries = products
      .filter((p) => !p.asinES && p.queryES)
      .map((p) => p.queryES);
    const initialVariationAsin = products[0]?.asinES || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: initialVariationAsin,
    })
      .then(async (bundle) => {
        if (cancelled) return;

        const nextItems: Record<string, AmazonLiveProduct | null> = {};
        const nextAlts: Record<string, AmazonLiveProduct[]> = {};

        products.forEach((p, idx) => {
          const key = `${p.name}-${idx}`;
          let resolved: AmazonLiveProduct | null = null;
          let alts: AmazonLiveProduct[] = [];

          if (p.asinES && bundle.items[p.asinES.toUpperCase()]) {
            resolved = bundle.items[p.asinES.toUpperCase()];
          } else if (p.queryES && Array.isArray(bundle.searches[p.queryES])) {
            const list = bundle.searches[p.queryES];
            if (list.length > 0) {
              resolved = list[0];
              alts = list.slice(1).filter((it) => it.in_stock && it.asin !== resolved?.asin);
            }
          }

          nextItems[key] = resolved;
          nextAlts[key] = alts;
        });

        setItemsByKey(nextItems);
        setAlternativesByKey(nextAlts);

        const firstResolved = nextItems[`${products[0].name}-0`];
        if (bundle.variations.length > 1 && initialVariationAsin) {
          setPrimaryVariations({
            asin: initialVariationAsin.toUpperCase(),
            dimensions: bundle.dimensions,
            variations: bundle.variations,
          });
        } else if (firstResolved?.asin && !initialVariationAsin) {
          const varData = await fetchAmazonVariations(firstResolved.asin);
          if (!cancelled && varData.variations.length > 1) {
            setPrimaryVariations({
              asin: firstResolved.asin,
              dimensions: varData.dimensions,
              variations: varData.variations,
            });
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingLive(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region, productsSignature, products]);

  const anyLivePrice =
    region === "ES" &&
    Object.values(itemsByKey).some((item) => Boolean(item && item.price_display));

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    const firstWithDate = Object.values(itemsByKey).find(
      (item) => item && item.price_display && item.fetched_at
    );
    return firstWithDate ? formatAmazonFetchedAt(firstWithDate.fetched_at) : "";
  }, [itemsByKey, region]);

  return (
    <div className="space-y-5">
      {/* Control Bar: Region + Tarjetas / Tabla Comparativa Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#100d0c]/12 bg-[#f5ede8] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-white p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3 py-1 transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3 py-1 transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
          {region === "ES" && anyLivePrice && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Precios Amazon.es en vivo
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setUserAmazonRegion("ES")}
            className={`rounded-full px-2.5 py-1 transition-colors ${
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

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {products.map((prod, idx) => {
            const key = `${prod.name}-${idx}`;
            const liveItem = region === "ES" ? itemsByKey[key] || null : null;
            const alts = region === "ES" ? alternativesByKey[key] || [] : [];
            const vars =
              idx === 0 && primaryVariations && liveItem?.asin === primaryVariations.asin
                ? primaryVariations.variations
                : [];
            const dims =
              idx === 0 && primaryVariations && liveItem?.asin === primaryVariations.asin
                ? primaryVariations.dimensions
                : [];

            return (
              <AmazonProductCard
                key={key}
                product={prod}
                index={idx}
                liveItem={liveItem}
                alternatives={alts}
                variations={vars}
                variationDimensions={dims}
                loadingLive={loadingLive}
                regionOverride={region}
              />
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/15 bg-white shadow-sm">
          <table className="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#100d0c] text-[#ece0d8]">
                <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">
                  Modelo
                </th>
                <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">
                  Ideal para y Claves
                </th>
                {anyLivePrice && (
                  <th className="px-4 py-3.5 font-mono text-xs uppercase tracking-wide">
                    Precio Amazon.es
                  </th>
                )}
                <th className="px-4 py-3.5 text-right font-mono text-xs uppercase tracking-wide">
                  Enlace
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {products.map((prod, idx) => {
                const key = `${prod.name}-${idx}`;
                const liveItem = region === "ES" ? itemsByKey[key] || null : null;
                const liveImg = liveItem?.image_medium_url || liveItem?.image_large_url || null;
                const liveUrl = liveItem
                  ? ensureEsPartnerTag(liveItem.detail_page_url, liveItem.asin)
                  : null;

                return (
                  <tr key={key} className="hover:bg-[#faf5f2]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {region === "ES" && liveImg && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                            <img
                              src={liveImg}
                              alt={prod.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#c8101a]">
                              #{idx + 1}
                            </span>
                            {prod.badge && (
                              <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 text-[10px] font-bold text-[#c8101a]">
                                {prod.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-black text-[#100d0c]">{prod.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#100d0c]/80">
                      <p className="font-bold text-[#0a2a9c]">{prod.bestFor}</p>
                      {prod.keySpecs?.length > 0 && (
                        <p className="mt-1 font-mono text-[11px] text-[#100d0c]/65">
                          {prod.keySpecs.slice(0, 3).join(" · ")}
                        </p>
                      )}
                    </td>
                    {anyLivePrice && (
                      <td className="px-4 py-3.5">
                        {liveItem?.price_display ? (
                          <div className="space-y-0.5">
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <span className="font-mono text-base font-black text-[#100d0c]">
                                {liveItem.price_display}
                              </span>
                              {liveItem.list_price_display &&
                                liveItem.list_price_display !== liveItem.price_display && (
                                  <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                                    {liveItem.list_price_display}
                                  </span>
                                )}
                              {typeof liveItem.savings_percentage === "number" &&
                                liveItem.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{liveItem.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {liveItem.in_stock && !liveItem.is_out_of_stock ? (
                              <span className="inline-block text-[11px] font-bold text-emerald-700">
                                ✓ En stock
                              </span>
                            ) : liveItem.is_out_of_stock ? (
                              <span className="inline-block text-[11px] font-bold text-amber-800">
                                Temporalmente sin stock
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-[#100d0c]/55">
                            Consultar en Amazon.es
                          </span>
                        )}
                      </td>
                    )}
                    <td className="px-4 py-3.5 text-right">
                      <AmazonButton
                        queryES={prod.queryES}
                        queryUS={prod.queryUS}
                        asinES={prod.asinES}
                        asinUS={prod.asinUS}
                        liveUrl={liveUrl}
                        liveAsin={liveItem?.asin || null}
                        regionOverride={region}
                        label={subtype === "vs-comparison" ? "Ver oferta" : "Ver en Amazon"}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-all hover:bg-[#a90c15]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {latestFetchedAt && (
        <p className="text-right font-mono text-[11px] text-[#100d0c]/55">
          Precios y disponibilidad de Amazon España consultados el {latestFetchedAt}. Sujetos a
          cambios en Amazon.es.
        </p>
      )}
    </div>
  );
}
