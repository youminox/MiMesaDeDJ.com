export type DjLevel = "beginner" | "intermediate" | "pro-club" | "vinyl-dvs";
export type DjEventType = "home-streaming" | "mobile-events" | "club-booth";
export type DjSpace = "compact-desk" | "home-room" | "portable-booth";
export type DjBudgetTier = "starter" | "balanced" | "prosumer" | "flagship";

export interface DjGearItem {
  role: string;
  name: string;
  brand: string;
  priceEur: number;
  why: string;
  keySpec: string;
  queryES: string;
  queryUS: string;
  articleSlug?: string;
}

export interface DjSetupRecommendation {
  title: string;
  summary: string;
  recommendedSoftware: string;
  recommendedPowerRms: string;
  cableAlert: string;
  budgetBreakdown: { label: string; pct: number }[];
  items: DjGearItem[];
  totalEstimateEur: number;
  relatedGuideSlugs: string[];
}

export const LEVEL_OPTIONS: { id: DjLevel; label: string; hint: string }[] = [
  { id: "beginner", label: "Principiante", hint: "Empiezo desde cero (2 canales)" },
  { id: "intermediate", label: "Intermedio", hint: "4 canales, Stems IA y fiestas" },
  { id: "pro-club", label: "Profesional / Club", hint: "Estándar club / Standalone USB" },
  { id: "vinyl-dvs", label: "Vinilo y Scratch", hint: "Tracción directa y DVS" },
];

export const EVENT_OPTIONS: { id: DjEventType; label: string; hint: string }[] = [
  { id: "home-streaming", label: "Casa y Streaming", hint: "Práctica, grabación y TikTok/Twitch" },
  { id: "mobile-events", label: "Eventos Móviles", hint: "Bodas, fiestas privadas (30–150 pers.)" },
  { id: "club-booth", label: "Cabina de Club", hint: "Preparación CDJ/XDJ o sala" },
];

export const SPACE_OPTIONS: { id: DjSpace; label: string; hint: string }[] = [
  { id: "compact-desk", label: "Escritorio compacto", hint: "Menos de 120 cm de ancho" },
  { id: "home-room", label: "Habitación dedicada", hint: "Mesa DJ fija de 140–180 cm" },
  { id: "portable-booth", label: "Cabina portátil", hint: "Plegable para transportar en coche" },
];

export const BUDGET_OPTIONS: { id: DjBudgetTier; label: string; range: string }[] = [
  { id: "starter", label: "Iniciación", range: "250 – 550 €/$" },
  { id: "balanced", label: "Equilibrado", range: "600 – 1.400 €/$" },
  { id: "prosumer", label: "Avanzado", range: "1.500 – 3.200 €/$" },
  { id: "flagship", label: "Profesional", range: "+3.500 €/$" },
];

export function computeDjBoothSetup(
  level: DjLevel,
  eventType: DjEventType,
  space: DjSpace,
  budget: DjBudgetTier
): DjSetupRecommendation {
  const items: DjGearItem[] = [];
  let recommendedSoftware = "Rekordbox DJ / Serato DJ Lite (Hardware Unlock)";
  let cableAlert =
    "Tu controladora sale por RCA estéreo no balanceado: usa cable RCA a RCA (corto < 3 m) para monitores activos o una caja directa pasiva (DI Box) si vas a tirar más de 5 metros hacia un equipo PA.";
  let recommendedPowerRms = "60–100 W RMS (monitores de campo cercano 4\"–5\")";
  let title = "Cabina DJ Equilibrada para Aprender y Grabar";
  let summary =
    "Cadena diseñada para dominar el beatmatching, la ecualización de 3 bandas y los Stems sin cuellos de botella ni gastos innecesarios.";

  // 1. Primary deck / controller / standalone / turntables
  if (level === "vinyl-dvs") {
    recommendedSoftware = "Vinilo Analógico + Serato DJ Pro DVS / Rekordbox DVS";
    if (budget === "starter" || budget === "balanced") {
      title = "Cabina Vinilo Tracción Directa Calidad-Precio";
      summary =
        "Dos platos de tracción directa con buen par motor combinados con una mesa de 2 canales con tarjeta DVS integrada para mezclar vinilo real y digital.";
      items.push(
        {
          role: "Giradiscos (x2)",
          name: "Audio-Technica AT-LP140XP (Par)",
          brand: "Audio-Technica",
          priceEur: 798,
          why: "Tracción directa de alto par, control pitch ±8/±16/±24% y cápsula AT-XP3 incluida.",
          keySpec: "Par >2.2 kgf·cm · Salida Phono",
          queryES: "Audio-Technica AT-LP140XP giradiscos DJ",
          queryUS: "Audio-Technica AT-LP140XP DJ turntable",
          articleSlug: "audio-technica-at-lp140xp-analisis",
        },
        {
          role: "Mezcladora 2 Canales",
          name: "Pioneer DJ DJM-250MK2",
          brand: "Pioneer DJ",
          priceEur: 369,
          why: "Crossfader Magvel para scratch, filtros Sound Color FX y desbloqueo nativo de Rekordbox DVS.",
          keySpec: "2 canales · USB DVS · Salida XLR",
          queryES: "Pioneer DJ DJM-250MK2 mezcladora",
          queryUS: "Pioneer DJ DJM-250MK2 DJ mixer",
          articleSlug: "pioneer-djm-250mk2-analisis",
        }
      );
      cableAlert =
        "Conecta siempre el cable de toma de tierra (GND) de ambos giradiscos al tornillo GND de la mezcladora y entra por entradas PHONO. De la DJM-250MK2 a tus altavoces utiliza cables XLR balanceados.";
    } else {
      title = "Cabina Vinilo & Club Profesional Analógica";
      summary =
        "Par de giradiscos estándar profesional con agujas Ortofon Concorde MKII y mesa analógica de referencia para club o batalla.";
      items.push(
        {
          role: "Giradiscos (x2)",
          name: "Pioneer DJ PLX-1000 (Par) + Ortofon Concorde MKII",
          brand: "Pioneer DJ",
          priceEur: 1620,
          why: "Alto par de 4.5 kgf·cm, aislamiento de vibraciones en club y seguimiento imperturbable.",
          keySpec: "4.5 kgf·cm · Brazo S · Concorde MKII",
          queryES: "Pioneer DJ PLX-1000 giradiscos",
          queryUS: "Pioneer DJ PLX-1000 turntable",
          articleSlug: "pioneer-plx-1000-analisis",
        },
        {
          role: "Mezcladora Club",
          name: "Allen & Heath Xone:96",
          brand: "Allen & Heath",
          priceEur: 1990,
          why: "Sonido analógico puro, EQ de 4 bandas, doble filtro VCF y doble interfaz USB 32-bit para Traktor/DVS.",
          keySpec: "4+2 canales · Dual USB · XLR/TRS",
          queryES: "Allen Heath Xone 96 mezcladora DJ",
          queryUS: "Allen Heath Xone 96 DJ mixer",
          articleSlug: "allen-heath-xone-96-analisis",
        }
      );
      cableAlert =
        "Usa cables RCA con apantallamiento doble y toma de tierra GND en Phono 1–4. Salida Master 1 por XLR balanceado y Booth por TRS 6.3 mm balanceado.";
    }
  } else if (level === "pro-club" || budget === "flagship") {
    recommendedSoftware = "Rekordbox Export USB / Engine DJ OS (Autónomo sin PC)";
    if (budget === "flagship") {
      title = "Cabina Flagship Estándar Club & Eventos";
      summary =
        "Sistema todo en uno de gama alta o dúo de club sin dependencia del ordenador, listo para memorias USB preparadas en Rekordbox y doble micrófono.";
      items.push({
        role: "Sistema Todo en Uno",
        name: "Pioneer DJ XDJ-RX3",
        brand: "Pioneer DJ",
        priceEur: 2099,
        why: "Pantalla táctil de 10.1\", flujo de trabajo calcado a CDJ-3000 + DJM-900NXS2 y salidas XLR + Booth TRS.",
        keySpec: "Standalone 2 ch · Pantalla 10.1\" · XLR",
        queryES: "Pioneer DJ XDJ-RX3 sistema DJ",
        queryUS: "Pioneer DJ XDJ-RX3 all in one DJ system",
        articleSlug: "pioneer-xdj-rx3-analisis",
      });
    } else {
      title = "Cabina Autónoma 4 Canales con Streaming Wi-Fi";
      summary =
        "Pincha sin portátil desde USB, SD o servicios streaming con 4 canales reales, Stems en Engine DJ y salidas XLR profesionales.";
      items.push({
        role: "Sistema Standalone",
        name: "Denon DJ SC LIVE 4",
        brand: "Denon DJ",
        priceEur: 1249,
        why: "4 canales autónomos, altavoces integrados de práctica, Wi-Fi para streaming, control DMX y salidas XLR + Booth.",
        keySpec: "Standalone 4 ch · Wi-Fi · XLR + TRS",
        queryES: "Denon DJ SC LIVE 4",
        queryUS: "Denon DJ SC LIVE 4 standalone",
        articleSlug: "denon-dj-sc-live-4-analisis",
      });
    }
    cableAlert =
      "Aprovecha las salidas XLR balanceadas del Master para tirar hasta 30 metros sin zumbidos hacia el PA y usa cables Jack TRS balanceados para la salida Booth.";
  } else if (level === "intermediate" || budget === "prosumer") {
    recommendedSoftware = "Rekordbox DJ / Serato DJ Pro (Stems IA por hardware)";
    if (budget === "prosumer") {
      title = "Cabina 4 Canales con Stems IA y Salidas Pro";
      summary =
        "Control total sobre voces, baterías e instrumentos en tiempo real con salidas balanceadas XLR para pasar de casa a fiestas y bares sin cambiar de equipo.";
      items.push({
        role: "Controladora 4 Canales",
        name: "Pioneer DJ DDJ-FLX10",
        brand: "Pioneer DJ",
        priceEur: 1649,
        why: "Botones dedicados Track Separation (Stems), pantallas en los jogs, salida DMX y Master XLR + Booth TRS.",
        keySpec: "4 canales · Stems · DMX · XLR",
        queryES: "Pioneer DJ DDJ-FLX10 controladora",
        queryUS: "Pioneer DJ DDJ-FLX10 DJ controller",
        articleSlug: "pioneer-ddj-flx10-analisis",
      });
      cableAlert =
        "Con la DDJ-FLX10 ya dispones de salidas balanceadas XLR Master y TRS Booth: conecta directamente a altavoces PA activos o monitores de estudio sin caja DI.";
    } else {
      title = "Cabina Intermedia 4 Canales o Construcción Metálica";
      summary =
        "El salto ideal desde 2 canales básicos: mayor precisión en pitch, salidas profesionales y base robusta para sesiones largas.";
      items.push({
        role: "Controladora Intermedia",
        name:
          space === "compact-desk"
            ? "Hercules DJControl Inpulse 500"
            : "AlphaTheta DDJ-GRV6",
        brand: space === "compact-desk" ? "Hercules" : "AlphaTheta",
        priceEur: space === "compact-desk" ? 299 : 849,
        why:
          space === "compact-desk"
            ? "Placa metálica, patas retráctiles, entrada Aux física y salidas Jack TRS balanceadas + RCA."
            : "4 canales con Groove Circuit para remezclar baterías en vivo y distribución inspirada en CDJ-3000.",
        keySpec:
          space === "compact-desk"
            ? "2 canales · Jack TRS + RCA · Serato/DJUCED"
            : "4 canales · Groove Circuit · USB-C",
        queryES:
          space === "compact-desk"
            ? "Hercules DJControl Inpulse 500"
            : "AlphaTheta DDJ-GRV6 controladora DJ",
        queryUS:
          space === "compact-desk"
            ? "Hercules DJControl Inpulse 500"
            : "AlphaTheta DDJ-GRV6 DJ controller",
        articleSlug:
          space === "compact-desk"
            ? "hercules-djcontrol-inpulse-500-analisis"
            : "alphatheta-ddj-grv6-analisis",
      });
      cableAlert =
        "Conecta siempre el portátil a su cargador original en la misma regleta que los altavoces y usa cables Jack TRS balanceados hacia tus monitores para evitar ruido de masa.";
    }
  } else {
    // Beginner
    recommendedSoftware = "Rekordbox DJ + Serato DJ Lite (incluidos por hardware)";
    if (budget === "starter" && space === "compact-desk") {
      title = "Cabina DJ Iniciación Ultracompacta y Fiable";
      summary =
        "El punto de partida más seguro para aprender a mezclar en escritorio con el estándar de disposición de Pioneer DJ / AlphaTheta.";
      items.push({
        role: "Controladora Iniciación",
        name: "Pioneer DJ DDJ-FLX4",
        brand: "Pioneer DJ",
        priceEur: 319,
        why: "Número 1 en ventas para aprender: diseño idéntico al estándar de club, USB-C, Bluetooth móvil y compatible con Rekordbox y Serato.",
        keySpec: "2 canales · Rekordbox/Serato · USB-C",
        queryES: "Pioneer DJ DDJ-FLX4 controladora",
        queryUS: "Pioneer DJ DDJ-FLX4 DJ controller",
        articleSlug: "pioneer-ddj-flx4-analisis",
      });
    } else {
      title = "Cabina Principiante Completa Lista para Crecer";
      summary =
        "Combinación equilibrada con controladora superventas, monitores de 5 pulgadas y auriculares resistentes que no tendrás que sustituir en años.";
      items.push({
        role: "Controladora Principal",
        name: "Pioneer DJ DDJ-FLX4",
        brand: "Pioneer DJ",
        priceEur: 319,
        why: "Referencia absoluta para empezar sin vicios técnicos y saltar después a XDJ o CDJ con curva de aprendizaje mínima.",
        keySpec: "2 canales · Smart CFX · RCA Out",
        queryES: "Pioneer DJ DDJ-FLX4 controladora",
        queryUS: "Pioneer DJ DDJ-FLX4 DJ controller",
        articleSlug: "pioneer-ddj-flx4-analisis",
      });
    }
  }

  // 2. Headphones
  if (budget === "starter") {
    items.push({
      role: "Auriculares DJ",
      name: "Pioneer DJ HDJ-CUE1",
      brand: "Pioneer DJ",
      priceEur: 69,
      why: "Graves definidos para clavar bombos en preescucha, cable rizado desmontable y diadema reforzada.",
      keySpec: "Cerrados · 40 mm · 32 Ω",
      queryES: "Pioneer DJ HDJ-CUE1 auriculares",
      queryUS: "Pioneer DJ HDJ-CUE1 DJ headphones",
      articleSlug: "pioneer-hdj-cue1-analisis",
    });
  } else {
    items.push({
      role: "Auriculares DJ",
      name: "Sennheiser HD 25",
      brand: "Sennheiser",
      priceEur: 149,
      why: "El estándar indiscutible en cabinas de todo el mundo: 120 dB SPL, 140 g de peso, aislamiento extremo y 100% reparables por piezas.",
      keySpec: "Supraaurales · 120 dB SPL · 70 Ω",
      queryES: "Sennheiser HD 25 auriculares DJ",
      queryUS: "Sennheiser HD 25 DJ headphones",
      articleSlug: "sennheiser-hd-25-analisis",
    });
  }

  // 3. Speakers (Home Monitors vs Mobile PA)
  if (eventType === "mobile-events") {
    recommendedPowerRms =
      budget === "starter" || budget === "balanced"
        ? "600–1.000 W RMS reales (2× PA activos de 12\" para 50–100 personas)"
        : "1.400–2.400 W RMS reales (2× PA 12\"/15\" + Subwoofer activo 15\" para 100–200 personas)";
    items.push({
      role: "Altavoces PA Eventos",
      name:
        budget === "flagship"
          ? "Electro-Voice ZLX-12P-G2 (Par) + Trípodes"
          : "Alto Professional TS412 / Mackie Thump212 (Par)",
      brand: budget === "flagship" ? "Electro-Voice" : "Alto / Mackie",
      priceEur: budget === "flagship" ? 1150 : 690,
      why: "Presión sonora real por encima de 126 dB SPL con mezclador integrado, limitador DSP y vasos para trípode de 35 mm.",
      keySpec: "PA Activo 12\" · XLR Combo · DSP",
      queryES:
        budget === "flagship"
          ? "Electro-Voice ZLX-12P-G2 altavoz activo"
          : "Alto Professional TS412 altavoz activo",
      queryUS:
        budget === "flagship"
          ? "Electro-Voice ZLX-12P-G2 powered speaker"
          : "Alto Professional TS412 powered speaker",
      articleSlug: "mejores-altavoces-pa-activos-dj-eventos",
    });
  } else if (budget === "starter") {
    recommendedPowerRms = "40–60 W RMS (monitores de escritorio 4\" con modo DJ)";
    items.push({
      role: "Monitores de Cabina",
      name: "Pioneer DJ DM-40D (Par)",
      brand: "Pioneer DJ",
      priceEur: 159,
      why: "Selector físico Modo DJ / Modo Producción, graves sorprendentes en escritorio y entrada RCA directa.",
      keySpec: "4\" · Clase D · RCA + Mini-jack",
      queryES: "Pioneer DJ DM-40D monitores",
      queryUS: "Pioneer DJ DM-40D DJ monitors",
      articleSlug: "pioneer-dm-40d-analisis",
    });
  } else if (budget === "balanced") {
    recommendedPowerRms = "80–100 W RMS (monitores activos 5\" con cuerpo en graves)";
    items.push({
      role: "Monitores de Cabina",
      name: "Pioneer DJ DM-50D (Par)",
      brand: "Pioneer DJ",
      priceEur: 219,
      why: "Woofer de 5 pulgadas con entrada TRS balanceada y RCA, ideales para sentir el subgrave en habitaciones medianas.",
      keySpec: "5\" · Modo DJ/Prod · TRS + RCA",
      queryES: "Pioneer DJ DM-50D monitores",
      queryUS: "Pioneer DJ DM-50D DJ monitors",
      articleSlug: "pioneer-dm-50d-analisis",
    });
  } else {
    recommendedPowerRms = "110–150 W RMS (monitores nearfield 5\"–7\" con DSP de sala)";
    items.push({
      role: "Monitores de Estudio",
      name: "KRK Rokit 5 G4 / G5 (Par)",
      brand: "KRK Systems",
      priceEur: 338,
      why: "Respuesta de graves contundente para electrónica y urbano, pantalla LCD con ecualizador DSP de sala y entradas XLR/TRS.",
      keySpec: "5\" Kevlar · DSP Sala · XLR/TRS",
      queryES: "KRK Rokit 5 monitores estudio",
      queryUS: "KRK Rokit 5 studio monitors",
      articleSlug: "krk-rokit-5-analisis",
    });
  }

  // 4. Lighting, Booth, Accessories & Streaming
  if (eventType === "mobile-events" || space === "portable-booth") {
    items.push(
      {
        role: "Iluminación Eventos",
        name:
          budget === "starter"
            ? "Betopper Pack Focos PAR LED RGBW + Soporte"
            : "Chauvet DJ GigBAR Move + ILS",
        brand: budget === "starter" ? "Betopper" : "Chauvet DJ",
        priceEur: budget === "starter" ? 139 : 949,
        why:
          budget === "starter"
            ? "Baño de color RGBW activado por sonido o DMX512 para transformar cualquier salón al instante."
            : "Barra 5 en 1 (cabezas móviles, derbys, wash, láser y estrobo) montada en un solo trípode en 5 minutos.",
        keySpec: budget === "starter" ? "RGBW · DMX512 · Sound Active" : "5-en-1 · Trípode + Pedal · ILS/DMX",
        queryES:
          budget === "starter"
            ? "Betopper focos PAR LED RGBW DJ"
            : "Chauvet DJ GigBAR Move iluminacion",
        queryUS:
          budget === "starter"
            ? "Betopper LED PAR stage lights DJ"
            : "Chauvet DJ GigBAR Move lighting",
        articleSlug: "mejores-luces-iluminacion-led-dj-fiestas",
      },
      {
        role: "Cabina y Transporte",
        name: "Cabina Plegable Vonyx DB3 Pro + Maleta UDG Creator",
        brand: "Vonyx / UDG",
        priceEur: 235,
        why: "Oculta cables, da presencia profesional en bodas y protege la controladora durante los traslados.",
        keySpec: "Estructura acero + Lycra + EVA",
        queryES: "Vonyx DB3 cabina DJ plegable",
        queryUS: "portable folding DJ booth facade stand",
        articleSlug: "mejores-mesas-cabinas-portatiles-dj",
      }
    );
  } else {
    items.push({
      role: "Protección, USB y Cables",
      name: "SanDisk Extreme Pro USB 3.2 + Soporte Laptop Gravity + Decksaver",
      brand: "SanDisk / Gravity / Decksaver",
      priceEur: 135,
      why: "Pendrive ultrarrápido sin cuelgues en Rekordbox/CDJ, ergonomía cervical para el portátil y cubierta contra polvo y líquidos.",
      keySpec: "USB 3.2 128GB · Stand acero · Policarbonato",
      queryES: "SanDisk Extreme Pro USB 3.2 128GB",
      queryUS: "SanDisk Extreme Pro USB 3.2 128GB",
      articleSlug: "mejores-pendrives-usb-rekordbox-cdj",
    });
  }

  const totalEstimateEur = items.reduce((acc, it) => acc + it.priceEur, 0);
  const budgetBreakdown =
    eventType === "mobile-events"
      ? [
          { label: "Controladora / Sistema", pct: 34 },
          { label: "Sonido PA y Cables", pct: 36 },
          { label: "Iluminación y Cabina", pct: 22 },
          { label: "Auriculares y Respaldo", pct: 8 },
        ]
      : [
          { label: "Controladora / Platos", pct: 52 },
          { label: "Monitores de Cabina", pct: 24 },
          { label: "Auriculares DJ", pct: 14 },
          { label: "Soportes, USB y Cables", pct: 10 },
        ];

  return {
    title,
    summary,
    recommendedSoftware,
    recommendedPowerRms,
    cableAlert,
    budgetBreakdown,
    items,
    totalEstimateEur,
    relatedGuideSlugs: [
      "como-conectar-controladora-dj-altavoces-mesa-mezclas",
      "orden-correcto-encendido-apagado-cabina-dj",
      "mejores-controladoras-dj-calidad-precio",
      "como-preparar-exportar-usb-rekordbox-cdj",
    ],
  };
}
