import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_SEARCHES_PER_CALL = 6;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonVariationsPayload {
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
}

export interface AmazonBundleResponse {
  live: boolean;
  country: "ES";
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveProduct | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveProduct[]>>();
const variationCache = new Map<string, CacheEntry<AmazonVariationsPayload>>();
const inflightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
}

function normalizeQueryKey(q: string): string {
  return q.trim().toLowerCase();
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postAmazonProducts<T>(
  payload: Record<string, unknown>,
  dedupeKey: string
): Promise<T | null> {
  const existing = inflightRequests.get(dedupeKey);
  if (existing) {
    return existing as Promise<T | null>;
  }

  const reqPromise = (async () => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(dedupeKey);
    }
  })();

  inflightRequests.set(dedupeKey, reqPromise);
  return reqPromise;
}

export function ensureEsPartnerTag(url: string | null | undefined, asin?: string): string | null {
  if (!url && asin && ASIN_RE.test(asin)) {
    return `https://www.amazon.es/dp/${asin}?tag=${AMAZON_TAG_ES}`;
  }
  if (!url) return null;
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("tag", AMAZON_TAG_ES);
    return parsed.toString();
  } catch {
    return url;
  }
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => a.trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set((req.searchQueries || []).map((q) => q.trim()).filter(Boolean))
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveProduct> = {};
  const searches: Record<string, AmazonLiveProduct[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, asin);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, normalizeQueryKey(q));
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariations = false;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationCache, cleanVarAsin);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariations = true;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCHES_PER_CALL);
  const batchCount = Math.max(asinChunks.length, queryChunks.length, needVariations ? 1 : 0);

  let firstReason: string | undefined;

  if (batchCount > 0) {
    const batchPromises = Array.from({ length: batchCount }, (_, idx) => {
      const batchAsins = asinChunks[idx] || [];
      const batchQueries = queryChunks[idx] || [];
      const batchVarAsin = idx === 0 && needVariations ? cleanVarAsin : "";

      const payload: Record<string, unknown> = {
        action: "bundle",
        country: "ES",
        partner_tag: AMAZON_TAG_ES,
      };
      if (batchAsins.length > 0) payload.asins = batchAsins;
      if (batchQueries.length > 0) payload.search_queries = batchQueries;
      if (batchVarAsin) payload.variation_asin = batchVarAsin;

      const dedupeKey = `bundle:${batchAsins.join(",")}|${batchQueries
        .map(normalizeQueryKey)
        .join(";")}|${batchVarAsin}`;

      return postAmazonProducts<{
        ok?: boolean;
        live?: boolean;
        reason?: string;
        items?: Record<string, AmazonLiveProduct>;
        searches?: Record<string, AmazonLiveProduct[]>;
        dimensions?: string[];
        variations?: AmazonLiveVariation[];
      }>(payload, dedupeKey).then((data) => {
        if (!data || !data.ok) {
          if (!firstReason) firstReason = data?.reason || "network_error";
          return;
        }
        if (data.reason && !firstReason) firstReason = data.reason;

        const returnedItems = data.items || {};
        for (const asin of batchAsins) {
          const found = returnedItems[asin] || null;
          setCached(itemCache, asin, found);
          if (found) items[asin] = found;
        }

        const returnedSearches = data.searches || {};
        for (const q of batchQueries) {
          const list = Array.isArray(returnedSearches[q]) ? returnedSearches[q] : [];
          setCached(searchCache, normalizeQueryKey(q), list);
          searches[q] = list;
          for (const it of list) {
            if (it?.asin) setCached(itemCache, it.asin, it);
          }
        }

        if (batchVarAsin) {
          const vPayload: AmazonVariationsPayload = {
            dimensions: Array.isArray(data.dimensions) ? data.dimensions : [],
            variations: Array.isArray(data.variations) ? data.variations : [],
          };
          setCached(variationCache, batchVarAsin, vPayload);
          dimensions = vPayload.dimensions;
          variations = vPayload.variations;
        }
      });
    });

    await Promise.all(batchPromises);
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    live: hasLive,
    country: "ES",
    items,
    searches,
    dimensions,
    variations,
    reason: hasLive ? undefined : firstReason,
  };
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 4
): Promise<AmazonLiveProduct[]> {
  const clean = keywords.trim();
  if (!clean) return [];
  const cacheKey = `${normalizeQueryKey(clean)}::${limit}`;
  const cached = getCached(searchCache, cacheKey) ?? getCached(searchCache, normalizeQueryKey(clean));
  if (cached !== undefined && cached.length > 0) {
    return cached.slice(0, limit);
  }

  const data = await postAmazonProducts<{
    ok?: boolean;
    results?: AmazonLiveProduct[];
  }>(
    {
      action: "search",
      country: "ES",
      partner_tag: AMAZON_TAG_ES,
      keywords: clean,
      limit: Math.min(Math.max(limit, 1), 6),
    },
    `search:${cacheKey}`
  );

  const results = Array.isArray(data?.results) ? data.results : [];
  setCached(searchCache, cacheKey, results);
  return results;
}

export async function fetchAmazonVariations(
  asin: string
): Promise<AmazonVariationsPayload> {
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const cached = getCached(variationCache, clean);
  if (cached !== undefined) return cached;

  const data = await postAmazonProducts<{
    ok?: boolean;
    dimensions?: string[];
    variations?: AmazonLiveVariation[];
  }>(
    {
      action: "variations",
      country: "ES",
      partner_tag: AMAZON_TAG_ES,
      asin: clean,
    },
    `variations:${clean}`
  );

  const payload: AmazonVariationsPayload = {
    dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
    variations: Array.isArray(data?.variations) ? data.variations : [],
  };
  setCached(variationCache, clean, payload);
  return payload;
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(dt);
  } catch {
    return "";
  }
}
