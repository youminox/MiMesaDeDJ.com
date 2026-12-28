"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  BUDGET_OPTIONS,
  computeDjBoothSetup,
  EVENT_OPTIONS,
  LEVEL_OPTIONS,
  SPACE_OPTIONS,
  type DjBudgetTier,
  type DjEventType,
  type DjLevel,
  type DjSpace,
} from "@/lib/dj-configurator-data";
import { openChat, PREFILL_CONFIGURATOR_EVENT } from "@/lib/chat-constants";

export default function DJBoothConfigurator({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [level, setLevel] = useState<DjLevel>("beginner");
  const [eventType, setEventType] = useState<DjEventType>("home-streaming");
  const [space, setSpace] = useState<DjSpace>("compact-desk");
  const [budget, setBudget] = useState<DjBudgetTier>("balanced");

  const pubSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (ev as CustomEvent<{
        level?: DjLevel;
        eventType?: DjEventType;
        space?: DjSpace;
        budget?: DjBudgetTier;
      }>).detail;
      if (detail?.level) setLevel(detail.level);
      if (detail?.eventType) setEventType(detail.eventType);
      if (detail?.space) setSpace(detail.space);
      if (detail?.budget) setBudget(detail.budget);
    };
    window.addEventListener(PREFILL_CONFIGURATOR_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_CONFIGURATOR_EVENT, onPrefill);
  }, []);

  const setup = useMemo(
    () => computeDjBoothSetup(level, eventType, space, budget),
    [level, eventType, space, budget]
  );

  const askAiPrompt = `Quiero montar esta cabina DJ (${setup.title}) para nivel ${level}, evento ${eventType}, espacio ${space} y presupuesto aproximado de ${setup.totalEstimateEur} €/$. ¿Qué cables o ajustes recomiendas para sacarle el máximo partido?`;

  return (
    <section
      id="configurador"
      className="relative z-10 scroll-mt-24 border-y border-[#100d0c]/12 bg-[#f5ede8] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#100d0c] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#ece0d8]">
            <span className="h-2 w-2 rounded-full bg-[#c8101a]" />
            Configurador Interactivo de Cabina DJ
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            Calcula tu cabina DJ.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[#100d0c]/80">
            Elige tu nivel, tipo de eventos, espacio disponible y presupuesto: calculamos la
            cadena exacta de equipos compatibles en Amazon, potencia RMS recomendada y alerta
            de cables XLR/TRS/RCA sin errores.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Panel */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                1. Nivel de experiencia
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {LEVEL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLevel(opt.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      level === opt.id
                        ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8] shadow-md"
                        : "border-[#100d0c]/12 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]/50"
                    }`}
                  >
                    <span className="block text-sm font-black">{opt.label}</span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        level === opt.id ? "text-[#ece0d8]/80" : "text-[#100d0c]/65"
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                2. Tipo de eventos o uso
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {EVENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEventType(opt.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      eventType === opt.id
                        ? "border-[#0a2a9c] bg-[#0a2a9c] text-white shadow-md"
                        : "border-[#100d0c]/12 bg-[#faf5f2] text-[#100d0c] hover:border-[#0a2a9c]/50"
                    }`}
                  >
                    <span className="block text-sm font-black">{opt.label}</span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        eventType === opt.id ? "text-white/80" : "text-[#100d0c]/65"
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                3. Espacio disponible
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {SPACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSpace(opt.id)}
                    className={`rounded-2xl border p-3 text-left transition-all ${
                      space === opt.id
                        ? "border-[#7a4a00] bg-[#7a4a00] text-white shadow-md"
                        : "border-[#100d0c]/12 bg-[#faf5f2] text-[#100d0c] hover:border-[#7a4a00]/50"
                    }`}
                  >
                    <span className="block text-xs font-black sm:text-sm">{opt.label}</span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        space === opt.id ? "text-white/80" : "text-[#100d0c]/65"
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                4. Presupuesto objetivo
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {BUDGET_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBudget(opt.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      budget === opt.id
                        ? "border-[#c8101a] bg-[#c8101a] text-white shadow-md"
                        : "border-[#100d0c]/12 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]/50"
                    }`}
                  >
                    <span className="block text-sm font-black">{opt.label}</span>
                    <span
                      className={`mt-0.5 block font-mono text-xs ${
                        budget === opt.id ? "text-white/90" : "text-[#100d0c]/70"
                      }`}
                    >
                      {opt.range}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] shadow-xl sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-6">
              <div className="max-w-lg">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Presupuesto Calculado · Cadena Compatible
                </p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {setup.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#ece0d8]/80">
                  {setup.summary}
                </p>
              </div>
              <div className="rounded-2xl bg-[#c8101a] px-5 py-3.5 text-right text-white">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-white/80">
                  Estimación Total
                </span>
                <span className="text-3xl font-black tracking-tight">
                  ~{setup.totalEstimateEur.toLocaleString("es-ES")} €/$
                </span>
              </div>
            </div>

            {/* Key Technical Specs */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.06] p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/60">
                  Software / Ecosistema
                </p>
                <p className="mt-1 text-sm font-bold text-white">{setup.recommendedSoftware}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.06] p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/60">
                  Potencia Recomendada
                </p>
                <p className="mt-1 text-sm font-bold text-white">{setup.recommendedPowerRms}</p>
              </div>
            </div>

            {/* Budget distribution bar */}
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]/65">
                Reparto Óptimo del Presupuesto
              </p>
              <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-white/10">
                {setup.budgetBreakdown.map((seg, i) => {
                  const colors = ["bg-[#c8101a]", "bg-[#3b66f5]", "bg-[#d98a1c]", "bg-[#ece0d8]"];
                  return (
                    <div
                      key={seg.label}
                      style={{ width: `${seg.pct}%` }}
                      className={colors[i % colors.length]}
                      title={`${seg.label}: ${seg.pct}%`}
                    />
                  );
                })}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#ece0d8]/80">
                {setup.budgetBreakdown.map((seg) => (
                  <span key={seg.label}>
                    <strong className="text-white">{seg.pct}%</strong> {seg.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Cable & Signal Alert */}
            <div className="rounded-2xl border border-[#c8101a]/40 bg-[#c8101a]/15 p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#ff9da2]">
                Alerta de Conexión y Cables Exactos
              </p>
              <p className="mt-1 text-sm leading-relaxed text-white/90">{setup.cableAlert}</p>
            </div>

            {/* Recommended Amazon Chain */}
            <div className="space-y-3">
              {setup.items.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#ece0d8]">
                        {item.role}
                      </span>
                      <span className="font-mono text-xs text-[#ff9da2]">~{item.priceEur} €/$</span>
                    </div>
                    <p className="text-base font-black text-white">{item.name}</p>
                    <p className="text-xs leading-relaxed text-[#ece0d8]/75">{item.why}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <span className="font-mono text-[11px] text-[#ece0d8]/60">{item.keySpec}</span>
                      {item.articleSlug && pubSet.has(item.articleSlug) && (
                        <Link
                          href={`/${item.articleSlug}/`}
                          className="text-xs font-bold text-[#ff9da2] underline underline-offset-4 hover:text-white"
                        >
                          Leer análisis completo →
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <AmazonButton
                      queryES={item.queryES}
                      queryUS={item.queryUS}
                      label="Ver en Amazon"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-all hover:scale-[1.03] hover:bg-[#a90c15]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => openChat(askAiPrompt)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-sm font-bold text-white transition-colors hover:border-[#c8101a] hover:bg-[#c8101a]"
              >
                <span>💬</span>
                <span>Afinar esta cabina con nuestro Asesor DJ IA</span>
              </button>
              <Link
                href="/guias/"
                className="text-sm font-bold text-[#ece0d8] underline decoration-[#c8101a] decoration-2 underline-offset-4 hover:text-white"
              >
                Explorar todas las comparativas →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
