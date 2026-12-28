"use client";

import { useEffect, useRef } from "react";
import { scrollToConfigurator } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelDjCabinasSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="cabinas" ref={sectionRef}>
      {/* Self-drawing Thick Red XLR Audio Cable */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="cabinas-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos cabinas.
          <br />
          Una señal limpia.
        </h2>

        {/* Row 1: Home Studio & Streaming (#home-studio) */}
        <article id="home-studio" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de cabina DJ de escritorio con controladora de dos canales, monitores activos de cinco pulgadas y auriculares cerrados"
            >
              {/* Desk surface */}
              <rect x="44" y="420" width="512" height="36" rx="14" fill="#d3bfb0" stroke="#100d0c" strokeWidth="4" />
              {/* Left & right nearfield monitors */}
              <rect x="58" y="218" width="96" height="202" rx="16" fill="#181413" stroke="#100d0c" strokeWidth="4" />
              <circle cx="106" cy="272" r="18" fill="#2c2522" />
              <circle cx="106" cy="272" r="5" fill="#c8101a" />
              <circle cx="106" cy="352" r="34" fill="#c9953b" />
              <circle cx="106" cy="352" r="13" fill="#100d0c" />

              <rect x="446" y="218" width="96" height="202" rx="16" fill="#181413" stroke="#100d0c" strokeWidth="4" />
              <circle cx="494" cy="272" r="18" fill="#2c2522" />
              <circle cx="494" cy="272" r="5" fill="#c8101a" />
              <circle cx="494" cy="352" r="34" fill="#c9953b" />
              <circle cx="494" cy="352" r="13" fill="#100d0c" />

              {/* Laptop on elevated stand */}
              <rect x="212" y="138" width="176" height="114" rx="12" fill="#100d0c" />
              <rect x="224" y="150" width="152" height="90" rx="6" fill="#0b1126" />
              <rect x="234" y="168" width="132" height="12" rx="3" fill="#0a2a9c" />
              <rect x="234" y="188" width="132" height="12" rx="3" fill="#c9953b" />
              <rect x="298" y="158" width="4" height="72" fill="#c8101a" />
              <rect x="278" y="252" width="44" height="36" fill="#2b2421" />

              {/* 2-Channel DJ Controller (DDJ-FLX4 archetype) */}
              <rect x="166" y="294" width="268" height="128" rx="16" fill="#151211" stroke="#ece0d8" strokeWidth="3" />
              {/* Left Jog */}
              <circle cx="222" cy="354" r="40" fill="#241f1d" stroke="#ece0d8" strokeWidth="3" />
              <circle cx="222" cy="354" r="22" fill="#100d0c" />
              <path d="M208 340 A20 20 0 0 1 240 354" stroke="#0a2a9c" strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* Right Jog */}
              <circle cx="378" cy="354" r="40" fill="#241f1d" stroke="#ece0d8" strokeWidth="3" />
              <circle cx="378" cy="354" r="22" fill="#100d0c" />
              <path d="M364 340 A20 20 0 0 1 396 354" stroke="#c8101a" strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* Mixer Center */}
              <rect x="285" y="314" width="6" height="58" rx="3" fill="#080706" />
              <rect x="309" y="314" width="6" height="58" rx="3" fill="#080706" />
              <rect x="278" y="336" width="20" height="8" rx="2" fill="#ece0d8" />
              <rect x="302" y="348" width="20" height="8" rx="2" fill="#ece0d8" />
              <rect x="274" y="392" width="52" height="5" rx="2" fill="#080706" />
              <rect x="294" y="387" width="12" height="15" rx="2" fill="#c8101a" />
            </svg>
          </div>

          <div className="row-copy">
            <h3>La Cabina Casa.</h3>
            <p>
              Controladora de 2 canales como Pioneer DDJ-FLX4 o Hercules Inpulse 500, monitores
              activos de 4&quot;–5&quot; y auriculares cerrados listos para practicar, grabar sets y
              transmitir sin saturar tu habitación.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  scrollToConfigurator({
                    level: "beginner",
                    eventType: "home-streaming",
                    space: "compact-desk",
                    budget: "balanced",
                  })
                }
                className="btn"
              >
                Cargar en configurador
              </button>
              <a href="#analisis-visuales" className="more">
                Ver rankings con fotos
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Standalone Club & Mobile Events (#eventos-club) */}
        <article id="eventos-club" className="row">
          <div
            ref={visual2Ref}
            className="row-visual row-cobalt-visual"
            style={{ order: 2 }}
          >
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(10,42,156,0.22)]"
              role="img"
              aria-label="Ilustración técnica de cabina DJ autónoma de cuatro canales con altavoces PA autoamplificados y barra de iluminación LED"
            >
              {/* Lighting T-Bar overhead */}
              <rect x="130" y="76" width="340" height="12" rx="6" fill="#100d0c" />
              <rect x="294" y="88" width="12" height="142" fill="#100d0c" />
              <circle cx="176" cy="96" r="18" fill="#0a2a9c" />
              <circle cx="246" cy="96" r="18" fill="#c8101a" />
              <circle cx="354" cy="96" r="18" fill="#c9953b" />
              <circle cx="424" cy="96" r="18" fill="#0a2a9c" />
              {/* Subtle light cones */}
              <polygon points="176,114 115,270 235,270" fill="rgba(10,42,156,0.12)" />
              <polygon points="424,114 365,270 485,270" fill="rgba(200,16,26,0.10)" />

              {/* Left & Right PA Speakers on Tripods */}
              <rect x="44" y="218" width="102" height="174" rx="18" fill="#151211" stroke="#0a2a9c" strokeWidth="4" />
              <circle cx="95" cy="316" r="36" fill="#231f1e" stroke="#ece0d8" strokeWidth="2.5" />
              <line x1="95" y1="392" x2="95" y2="496" stroke="#100d0c" strokeWidth="8" />
              <line x1="95" y1="454" x2="54" y2="512" stroke="#100d0c" strokeWidth="7" strokeLinecap="round" />
              <line x1="95" y1="454" x2="136" y2="512" stroke="#100d0c" strokeWidth="7" strokeLinecap="round" />

              <rect x="454" y="218" width="102" height="174" rx="18" fill="#151211" stroke="#0a2a9c" strokeWidth="4" />
              <circle cx="505" cy="316" r="36" fill="#231f1e" stroke="#ece0d8" strokeWidth="2.5" />
              <line x1="505" y1="392" x2="505" y2="496" stroke="#100d0c" strokeWidth="8" />
              <line x1="505" y1="454" x2="464" y2="512" stroke="#100d0c" strokeWidth="7" strokeLinecap="round" />
              <line x1="505" y1="454" x2="546" y2="512" stroke="#100d0c" strokeWidth="7" strokeLinecap="round" />

              {/* Folding DJ Booth Facade */}
              <rect x="166" y="346" width="268" height="164" rx="14" fill="#100d0c" />
              <rect x="182" y="362" width="236" height="132" rx="8" fill="#0a2a9c" opacity="0.92" />
              {/* Standalone 4-Channel Unit on top */}
              <rect x="174" y="282" width="252" height="72" rx="12" fill="#1b1716" stroke="#ece0d8" strokeWidth="3" />
              <rect x="258" y="292" width="84" height="24" rx="4" fill="#0b1126" stroke="#c8101a" strokeWidth="2" />
              <circle cx="218" cy="318" r="22" fill="#2c2522" stroke="#ece0d8" strokeWidth="2.5" />
              <circle cx="382" cy="318" r="22" fill="#2c2522" stroke="#ece0d8" strokeWidth="2.5" />
            </svg>
          </div>

          <div
            className="row-copy row-cobalt-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>El Set Directo.</h3>
            <p>
              Sistema autónomo sin portátil (Denon SC LIVE 4 o Pioneer XDJ-RX3), salidas XLR
              balanceadas, altavoces PA de 12&quot; y barra LED DMX lista para bodas, bares y
              fiestas móviles de hasta 150 personas.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  scrollToConfigurator({
                    level: "pro-club",
                    eventType: "mobile-events",
                    space: "portable-booth",
                    budget: "prosumer",
                  })
                }
                className="btn"
              >
                Calcular set móvil
              </button>
              <a href="#categorias" className="more">
                Ver las 8 categorías
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
