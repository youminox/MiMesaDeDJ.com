#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (300 unique DJ articles: 160 TX + 140 INFO) for MiMesaDeDJ.com
 * - 8 Clusters, 0% cannibalization, 0% year-in-slug, 0% future vault links
 * - Exactly 20 flagship Day-1 transactional items with requiresImage: true
 * - 60 Day-1 indexed (20%, 7-8 per cluster) + 240 Vault (80%, 2/day x 120 days Round-Robin)
 */
import fs from "node:fs";
import path from "node:path";

const LAUNCH_DATE = "2026-12-28";

function addDaysIso(startIso, offsetDays) {
  const d = new Date(`${startIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

// Helper for concise transactional definitions
function tx(
  cluster,
  subtype,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  opts = {}
) {
  return {
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: opts.sec || [
      `${primaryKeyword} opiniones`,
      `${primaryKeyword} amazon`,
      `${primaryKeyword} precio`,
      `comprar ${primaryKeyword}`,
    ],
    searchIntentSummary: opts.intent || `Intención comercial directa para ${primaryKeyword} con modelos reales en Amazon.`,
    title,
    metaDescription,
    amazonBrandsModels,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: Boolean(opts.visualBrief),
    uniqueVisualBrief: opts.visualBrief || null,
    forceDay1: Boolean(opts.day1 || opts.visualBrief),
  };
}

// Helper for concise informational definitions
function info(cluster, slug, primaryKeyword, title, metaDescription, amazonBrandsModels, opts = {}) {
  return {
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: opts.sec || [
      `${primaryKeyword} guia`,
      `${primaryKeyword} paso a paso`,
      `${primaryKeyword} dj`,
    ],
    searchIntentSummary: opts.intent || `Intención informativa/técnica para resolver ${primaryKeyword} en cabina DJ.`,
    title,
    metaDescription,
    amazonBrandsModels,
    targetWords: "900-1300",
    minWords: 850,
    requiresImage: false,
    uniqueVisualBrief: null,
    forceDay1: Boolean(opts.day1),
  };
}

const RAW_ITEMS = [
  // =========================================================================
  // CLUSTER 1: controladoras-dj (37 TX + 22 INFO = 59 | 5 images)
  // Subtypes: 2 top-ranking, 18 single-product, 6 product-type, 5 brand, 6 vs-comparison
  // =========================================================================
  tx(
    "controladoras-dj",
    "top-ranking",
    "mejores-controladoras-dj-calidad-precio",
    "mejores controladoras dj calidad precio",
    "Mejores Controladoras DJ Calidad-Precio: Ranking Real",
    "Comparamos las mejores controladoras DJ calidad-precio en Amazon España y USA: Pioneer DDJ-FLX4, Hercules Inpulse 500, Numark Platinum FX y AlphaTheta DDJ-GRV6.",
    ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500", "Numark Mixtrack Platinum FX", "AlphaTheta DDJ-GRV6", "Pioneer DJ DDJ-FLX10"],
    {
      visualBrief:
        "Modern black 2-channel and 4-channel DJ controllers arranged cleanly on a pale oak home studio desk beside closed-back DJ headphones and active speakers",
    }
  ),
  tx(
    "controladoras-dj",
    "top-ranking",
    "mejores-controladoras-dj-principiantes",
    "mejores controladoras dj para principiantes",
    "Mejores Controladoras DJ para Principiantes desde Cero",
    "Guía definitiva para comprar tu primera controladora DJ sin equivocarte: comparamos DDJ-FLX4, AlphaTheta DDJ-FLX2, Hercules Inpulse 200 MK2 y Numark Party Mix II.",
    ["Pioneer DJ DDJ-FLX4", "AlphaTheta DDJ-FLX2", "Hercules DJControl Inpulse 200 MK2", "Hercules DJControl Inpulse 300 MK2", "Numark Party Mix II"],
    {
      visualBrief:
        "Compact beginner two-channel DJ controller connected to a sleek laptop on a bright Spanish bedroom desk with warm morning light and cozy bookshelf backdrop",
    }
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "pioneer-ddj-flx4-analisis",
    "pioneer ddj flx4 analisis",
    "Pioneer DJ DDJ-FLX4: Análisis, Especificaciones y Opiniones",
    "Prueba técnica completa de la Pioneer DJ DDJ-FLX4: compatibilidad Rekordbox y Serato, Smart CFX, USB-C, salida RCA, pros, contras y rivales directos en Amazon.",
    ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500", "Numark Mixtrack Platinum FX"],
    {
      visualBrief:
        "Close-up editorial photograph of a matte black two-channel DJ controller with tactile jog wheels, illuminated cue pads and USB-C cable on warm walnut table",
    }
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "pioneer-ddj-flx10-analisis",
    "pioneer ddj flx10 analisis",
    "Pioneer DJ DDJ-FLX10: Análisis Pro, Stems y Opiniones",
    "Evaluamos a fondo la Pioneer DJ DDJ-FLX10 de 4 canales: separación Track Separation Stems por hardware, pantallas en jogs, salida DMX, XLR y comparativa profesional.",
    ["Pioneer DJ DDJ-FLX10", "Rane Four", "AlphaTheta DDJ-GRV6"],
    {
      visualBrief:
        "Flagship four-channel club DJ controller with full-size jog wheels, multicolored backlit performance pads, and XLR cables inside a dark minimalist booth",
    }
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "hercules-djcontrol-inpulse-500-analisis",
    "hercules djcontrol inpulse 500 analisis",
    "Hercules DJControl Inpulse 500: Análisis, Pros y Contras",
    "Análisis técnico de la Hercules DJControl Inpulse 500: base metálica, patas retráctiles, salidas Jack TRS balanceadas, entrada Aux, DJUCED y Serato DJ Lite.",
    ["Hercules DJControl Inpulse 500", "Pioneer DJ DDJ-FLX4", "Numark Mixtrack Platinum FX"],
    {
      visualBrief:
        "Brushed metal-plate two-channel DJ controller resting on extended folding feet on a contemporary studio console next to braided audio cables and headphones",
    }
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "alphatheta-ddj-flx2-analisis",
    "alphatheta ddj flx2 analisis",
    "AlphaTheta DDJ-FLX2: Análisis de la Controladora Ultracompacta",
    "Todo sobre la AlphaTheta DDJ-FLX2: uso con móvil, tablet y portátil, Rekordbox, Serato y djay, limitaciones de salida y cuándo conviene saltar a la DDJ-FLX4.",
    ["AlphaTheta DDJ-FLX2", "Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 200 MK2"],
    { day1: true }
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "alphatheta-ddj-grv6-analisis",
    "alphatheta ddj grv6 analisis",
    "AlphaTheta DDJ-GRV6: Análisis, Groove Circuit y Opiniones",
    "Revisamos la AlphaTheta DDJ-GRV6 de 4 canales: función Groove Circuit para remezclar baterías en vivo, distribución CDJ-3000, salida TRS balanceada y comparativa.",
    ["AlphaTheta DDJ-GRV6", "Pioneer DJ DDJ-FLX10", "Numark NS4FX"],
    { day1: true }
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "pioneer-ddj-rev1-analisis",
    "pioneer ddj rev1 analisis",
    "Pioneer DJ DDJ-REV1: Análisis Estilo Batalla y Scratch",
    "Análisis de la Pioneer DJ DDJ-REV1 con disposición tipo giradiscos en batalla, palancas de efectos, integración con Serato DJ Lite y comparativa para scratch inicial.",
    ["Pioneer DJ DDJ-REV1", "Numark Mixtrack Pro FX", "Hercules DJControl Inpulse 300 MK2"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "pioneer-ddj-rev5-analisis",
    "pioneer ddj rev5 analisis",
    "Pioneer DJ DDJ-REV5: Análisis, Jogs Grandes y Auto BPM",
    "Evaluamos la Pioneer DJ DDJ-REV5: jog wheels mecánicos grandes, transición automática de BPM, control Stems dedicado, doble USB-C y salidas XLR balanceadas.",
    ["Pioneer DJ DDJ-REV5", "Pioneer DJ DDJ-REV7", "Rane Four"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "pioneer-ddj-rev7-analisis",
    "pioneer ddj rev7 analisis",
    "Pioneer DJ DDJ-REV7: Análisis con Platos Motorizados",
    "Prueba detallada de la Pioneer DJ DDJ-REV7 con platos motorizados de 7 pulgadas, pantallas On-Jog, crossfader Magvel Pro y rendimiento en batalla Serato DJ Pro.",
    ["Pioneer DJ DDJ-REV7", "Rane One", "Hercules DJControl Inpulse T7"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "hercules-djcontrol-inpulse-200-mk2-analisis",
    "hercules djcontrol inpulse 200 mk2 analisis",
    "Hercules DJControl Inpulse 200 MK2: Análisis y Opiniones",
    "Analizamos la Hercules Inpulse 200 MK2 con guías luminosas Beatmatch Guide, soporte Serato DJ Lite y DJUCED, Stems básicos y si merece la pena para tu primer mes.",
    ["Hercules DJControl Inpulse 200 MK2", "AlphaTheta DDJ-FLX2", "Numark Party Mix II"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "hercules-djcontrol-inpulse-300-mk2-analisis",
    "hercules djcontrol inpulse 300 mk2 analisis",
    "Hercules DJControl Inpulse 300 MK2: Análisis Técnico",
    "Revisamos la Hercules Inpulse 300 MK2: 16 pads, ecualizador de 3 bandas, jogs más precisos, Serato DJ Lite y DJUCED frente a la competencia bajo 220 euros.",
    ["Hercules DJControl Inpulse 300 MK2", "Numark Mixtrack Pro FX", "Pioneer DJ DDJ-FLX4"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "hercules-djcontrol-inpulse-t7-analisis",
    "hercules djcontrol inpulse t7 analisis",
    "Hercules DJControl Inpulse T7: Platos Motorizados al Detalle",
    "Análisis de la Hercules Inpulse T7 con vinilos motorizados de 7 pulgadas, slipmats de fieltro, salidas XLR balanceadas y precio rompedor para iniciarse en scratch.",
    ["Hercules DJControl Inpulse T7", "Rane One", "Pioneer DJ DDJ-REV7"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "numark-mixtrack-platinum-fx-analisis",
    "numark mixtrack platinum fx analisis",
    "Numark Mixtrack Platinum FX: Análisis y Pantallas en Jogs",
    "Análisis profundo de la Numark Mixtrack Platinum FX: jog wheels de 6 pulgadas con pantalla LCD integrada, control de 4 decks, palancas de FX y relación calidad-precio.",
    ["Numark Mixtrack Platinum FX", "Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "numark-party-mix-live-analisis",
    "numark party mix live analisis",
    "Numark Party Mix Live: Controladora con Altavoces y Luces",
    "Evaluamos la Numark Party Mix Live con altavoces integrados y bolas LED sincronizadas al ritmo: alcance real en fiestas caseras y limitaciones frente a equipos serios.",
    ["Numark Party Mix Live", "Numark Party Mix II", "Hercules DJControl Inpulse 200 MK2"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "numark-ns4fx-analisis",
    "numark ns4fx analisis",
    "Numark NS4FX: Análisis de la Controladora 4 Canales Asequible",
    "Prueba de la Numark NS4FX: 4 canales independientes, salidas XLR balanceadas, Booth RCA, palancas FX y por qué triunfa entre DJs móviles con presupuesto ajustado.",
    ["Numark NS4FX", "AlphaTheta DDJ-GRV6", "Traktor Kontrol S3"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "traktor-kontrol-s2-mk3-analisis",
    "traktor kontrol s2 mk3 analisis",
    "Native Instruments Traktor Kontrol S2 MK3: Análisis Completo",
    "Revisamos la Traktor Kontrol S2 MK3 con licencia completa de Traktor Pro, tarjeta de audio limpia, Mixer FX inmediatos y cómo rinde frente a Pioneer DDJ-FLX4.",
    ["Native Instruments Traktor Kontrol S2 MK3", "Pioneer DJ DDJ-FLX4", "Traktor Kontrol S3"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "traktor-kontrol-s4-mk3-analisis",
    "traktor kontrol s4 mk3 analisis",
    "Traktor Kontrol S4 MK3: Análisis con Haptic Drive Motorizado",
    "Análisis técnico de la Traktor Kontrol S4 MK3: 4 canales, jog wheels motorizados con respuesta háptica, pantallas RGB, entrada Phono DVS y salidas XLR balanceadas.",
    ["Native Instruments Traktor Kontrol S4 MK3", "Pioneer DJ DDJ-FLX10", "Denon DJ SC LIVE 4"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "roland-dj-202-analisis",
    "roland dj 202 analisis",
    "Roland DJ-202: Análisis con Caja de Ritmos TR-808/909",
    "Analizamos la Roland DJ-202: secuenciador de ritmos clásicos TR-808 y TR-909 integrado, salida MIDI Out, entrada de micrófono con efectos y baja latencia en Serato.",
    ["Roland DJ-202", "Roland DJ-505", "Pioneer DJ DDJ-FLX4"]
  ),
  tx(
    "controladoras-dj",
    "single-product",
    "rane-four-analisis",
    "rane four analisis",
    "Rane Four: Análisis Profesional para Stems y Serato DJ Pro",
    "Evaluación de la Rane Four de 4 canales: construcción blindada en acero, división Stem Split por canal, jogs capacitivos de 8.5 pulgadas y calidad sonora de club.",
    ["Rane Four", "Pioneer DJ DDJ-FLX10", "Rane One"]
  ),
  // 6 product-type
  tx(
    "controladoras-dj",
    "product-type",
    "mejores-controladoras-dj-4-canales",
    "controladoras dj 4 canales",
    "Mejores Controladoras DJ de 4 Canales: Comparativa y Guía",
    "Comparamos las mejores controladoras DJ de 4 canales en Amazon: Pioneer DDJ-FLX10, AlphaTheta DDJ-GRV6, Numark NS4FX, Traktor S4 MK3 y Rane Four.",
    ["Pioneer DJ DDJ-FLX10", "AlphaTheta DDJ-GRV6", "Numark NS4FX", "Traktor Kontrol S4 MK3", "Rane Four"]
  ),
  tx(
    "controladoras-dj",
    "product-type",
    "controladoras-dj-baratas-menos-200-euros",
    "controladoras dj menos de 200 euros",
    "Controladoras DJ por Menos de 200 €/$ que Sí Valen la Pena",
    "Selección real de controladoras económicas en Amazon por debajo de 200 €/$ sin caer en juguetes: AlphaTheta DDJ-FLX2, Hercules Inpulse 200 MK2, Numark Party Mix II y DJ2GO2.",
    ["AlphaTheta DDJ-FLX2", "Hercules DJControl Inpulse 200 MK2", "Numark Party Mix II", "Numark DJ2GO2 Touch", "Hercules DJControl Starlight"]
  ),
  tx(
    "controladoras-dj",
    "product-type",
    "controladoras-dj-compactas-portatiles-mochila",
    "controladoras dj compactas portatiles",
    "Controladoras DJ Compactas y Portátiles para Viaje y Mochila",
    "Las mejores controladoras DJ de bolsillo y respaldo para viajar ligero: Reloop Ready, Reloop Buddy, Hercules Starlight, Numark DJ2GO2 Touch y AlphaTheta DDJ-FLX2.",
    ["Reloop Ready", "Reloop Buddy", "Numark DJ2GO2 Touch", "Hercules DJControl Starlight", "AlphaTheta DDJ-FLX2"]
  ),
  tx(
    "controladoras-dj",
    "product-type",
    "controladoras-dj-para-ipad-y-movil",
    "controladoras dj para ipad y movil",
    "Mejores Controladoras DJ para iPad, iPhone y Android",
    "Pincha desde tablet o smartphone con Algoriddim djay, Rekordbox Mobile y Apple Music: comparamos Reloop Buddy, Hercules DJControl Mix, AlphaTheta DDJ-FLX2 y DDJ-FLX4.",
    ["Reloop Buddy", "Hercules DJControl Mix", "AlphaTheta DDJ-FLX2", "Pioneer DJ DDJ-FLX4", "Reloop Mixtour Pro"]
  ),
  tx(
    "controladoras-dj",
    "product-type",
    "controladoras-dj-platos-motorizados-scratch",
    "controladoras dj platos motorizados scratch",
    "Controladoras DJ con Platos Motorizados para Scratch y Turntablism",
    "Comparamos sensación de vinilo real en formato controladora: Hercules Inpulse T7, Rane One, Pioneer DDJ-REV7 y Traktor Kontrol S4 MK3.",
    ["Hercules DJControl Inpulse T7", "Rane One", "Pioneer DJ DDJ-REV7", "Traktor Kontrol S4 MK3"]
  ),
  tx(
    "controladoras-dj",
    "product-type",
    "controladoras-dj-para-serato-dj-pro",
    "controladoras dj para serato dj pro",
    "Mejores Controladoras DJ con Desbloqueo de Serato DJ Pro",
    "Qué controladoras desbloquean Serato DJ Pro sin pagar suscripción aparte y ofrecen control nativo de Stems: DDJ-FLX10, Rane Four, DDJ-REV5 y Roland DJ-505.",
    ["Pioneer DJ DDJ-FLX10", "Rane Four", "Pioneer DJ DDJ-REV5", "Roland DJ-505", "Pioneer DJ DDJ-REV7"]
  ),
  // 5 brand
  tx(
    "controladoras-dj",
    "brand",
    "controladoras-pioneer-dj-alphatheta-comparativa",
    "controladoras pioneer dj alphatheta",
    "Controladoras Pioneer DJ y AlphaTheta: Gama Completa y Cuál Elegir",
    "Diferencias claras entre toda la línea actual de Pioneer DJ / AlphaTheta en Amazon: DDJ-FLX2, DDJ-FLX4, DDJ-GRV6, DDJ-FLX10, DDJ-REV1 y DDJ-REV5.",
    ["AlphaTheta DDJ-FLX2", "Pioneer DJ DDJ-FLX4", "AlphaTheta DDJ-GRV6", "Pioneer DJ DDJ-FLX10", "Pioneer DJ DDJ-REV5"]
  ),
  tx(
    "controladoras-dj",
    "brand",
    "controladoras-hercules-djcontrol-comparativa",
    "controladoras hercules djcontrol",
    "Controladoras Hercules DJControl: Comparativa de Toda la Gama",
    "Comparamos Starlight, DJControl Mix, Inpulse 200 MK2, 300 MK2, Inpulse 500 e Inpulse T7 para elegir la controladora Hercules exacta según tu presupuesto.",
    ["Hercules DJControl Starlight", "Hercules DJControl Inpulse 200 MK2", "Hercules DJControl Inpulse 300 MK2", "Hercules DJControl Inpulse 500", "Hercules DJControl Inpulse T7"]
  ),
  tx(
    "controladoras-dj",
    "brand",
    "controladoras-numark-comparativa-modelos",
    "controladoras numark dj",
    "Controladoras Numark DJ: Comparativa de Modelos en Amazon",
    "Analizamos la familia Numark desde DJ2GO2 Touch y Party Mix Live hasta Mixtrack Pro FX, Platinum FX y la 4 canales NS4FX con salidas XLR.",
    ["Numark DJ2GO2 Touch", "Numark Party Mix Live", "Numark Mixtrack Pro FX", "Numark Mixtrack Platinum FX", "Numark NS4FX"]
  ),
  tx(
    "controladoras-dj",
    "brand",
    "controladoras-native-instruments-traktor-comparativa",
    "controladoras native instruments traktor",
    "Controladoras Native Instruments Traktor: S2, S3, S4 y X1 MK3",
    "Guía del ecosistema modular y todo en uno de Native Instruments en Amazon: diferencias reales entre Traktor Kontrol S2 MK3, S3, S4 MK3 y el módulo X1 MK3.",
    ["Traktor Kontrol S2 MK3", "Traktor Kontrol S3", "Traktor Kontrol S4 MK3", "Traktor X1 MK3"]
  ),
  tx(
    "controladoras-dj",
    "brand",
    "controladoras-roland-dj-comparativa",
    "controladoras roland dj",
    "Controladoras Roland DJ: DJ-202, DJ-505 y DJ-707M Comparadas",
    "Comparamos la serie Roland DJ con cajas de ritmos TR integradas, baja latencia y gestión de sonido móvil profesional en la DJ-707M.",
    ["Roland DJ-202", "Roland DJ-505", "Roland DJ-707M"]
  ),
  // 6 vs-comparison
  tx(
    "controladoras-dj",
    "vs-comparison",
    "pioneer-ddj-flx4-vs-hercules-inpulse-500",
    "pioneer ddj flx4 vs hercules inpulse 500",
    "Pioneer DDJ-FLX4 vs Hercules Inpulse 500: ¿Cuál Comprar?",
    "Duelo definitivo de iniciación avanzada: salidas balanceadas TRS y chasis metálico de la Inpulse 500 frente al ecosistema Rekordbox y diseño de club de la DDJ-FLX4.",
    ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500"],
    { day1: true }
  ),
  tx(
    "controladoras-dj",
    "vs-comparison",
    "pioneer-ddj-flx4-vs-numark-mixtrack-platinum-fx",
    "pioneer ddj flx4 vs numark mixtrack platinum fx",
    "Pioneer DDJ-FLX4 vs Numark Mixtrack Platinum FX: Comparativa",
    "Enfrentamos los jogs de 6 pulgadas con pantalla LCD y 4 decks de Numark contra la versatilidad Rekordbox/Serato y Smart Mixing de la Pioneer DDJ-FLX4.",
    ["Pioneer DJ DDJ-FLX4", "Numark Mixtrack Platinum FX"]
  ),
  tx(
    "controladoras-dj",
    "vs-comparison",
    "alphatheta-ddj-flx2-vs-hercules-inpulse-200-mk2",
    "alphatheta ddj flx2 vs hercules inpulse 200 mk2",
    "AlphaTheta DDJ-FLX2 vs Hercules Inpulse 200 MK2: Duelo Inicial",
    "Cuál elegir por debajo de 180 €/$: comparamos conectividad móvil Bluetooth/USB-C de la DDJ-FLX2 frente a la salida RCA y guías luminosas de la Inpulse 200 MK2.",
    ["AlphaTheta DDJ-FLX2", "Hercules DJControl Inpulse 200 MK2"]
  ),
  tx(
    "controladoras-dj",
    "vs-comparison",
    "alphatheta-ddj-grv6-vs-pioneer-ddj-flx10",
    "alphatheta ddj grv6 vs pioneer ddj flx10",
    "AlphaTheta DDJ-GRV6 vs Pioneer DDJ-FLX10: ¿Compensa la Diferencia?",
    "Comparamos dos 4 canales de la misma casa: Groove Circuit y precio ajustado de la DDJ-GRV6 frente a salidas XLR, entradas Phono, DMX y pantallas en jog de la DDJ-FLX10.",
    ["AlphaTheta DDJ-GRV6", "Pioneer DJ DDJ-FLX10"]
  ),
  tx(
    "controladoras-dj",
    "vs-comparison",
    "pioneer-ddj-flx10-vs-rane-four",
    "pioneer ddj flx10 vs rane four",
    "Pioneer DDJ-FLX10 vs Rane Four: Batalla de 4 Canales con Stems",
    "Enfrentamos los dos referentes profesionales de Stems por hardware: Rekordbox + DMX en Pioneer DDJ-FLX10 frente a construcción de acero y Stem Split de Rane Four.",
    ["Pioneer DJ DDJ-FLX10", "Rane Four"]
  ),
  tx(
    "controladoras-dj",
    "vs-comparison",
    "pioneer-ddj-flx4-vs-traktor-kontrol-s2-mk3",
    "pioneer ddj flx4 vs traktor kontrol s2 mk3",
    "Pioneer DDJ-FLX4 vs Traktor Kontrol S2 MK3: Comparativa Real",
    "¿Rekordbox/Serato con la DDJ-FLX4 o licencia completa de Traktor Pro 4 con la Kontrol S2 MK3? Analizamos salidas, FX, jogs y proyección hacia club.",
    ["Pioneer DJ DDJ-FLX4", "Traktor Kontrol S2 MK3"]
  ),
  // 22 INFO in Cluster 1
  info("controladoras-dj", "que-es-una-controladora-dj-y-como-funciona", "que es una controladora dj", "Qué es una Controladora DJ y Cómo Funciona Paso a Paso", "Entiende cada sección de una controladora DJ: jog wheels, pitch fader, ecualizador de 3 bandas, pads de rendimiento, tarjeta de sonido interna y flujo MIDI.", ["Pioneer DJ DDJ-FLX4"], { day1: true }),
  info("controladoras-dj", "controladora-2-canales-vs-4-canales-cual-elegir", "controladora 2 canales vs 4 canales", "Controladora de 2 Canales vs 4 Canales: Cuándo Dar el Salto", "Ventajas prácticas de mezclar con 2 decks frente a 4 canales reales para acapellas, loops de batería y mashups en directo sin complicarte el flujo.", ["Pioneer DJ DDJ-FLX4", "AlphaTheta DDJ-GRV6"], { day1: true }),
  info("controladoras-dj", "que-son-los-stems-dj-como-usarlos-en-directo", "stems dj inteligencia artificial", "Qué Son los Stems en DJ y Cómo Separar Voces e Instrumentos con IA", "Aprende cómo funciona la separación por inteligencia artificial en tiempo real (vocal, batería, bajo y melodía) y cómo evitar artefactos metálicos en la pista.", ["Pioneer DJ DDJ-FLX10", "Rane Four"], { day1: true }),
  info("controladoras-dj", "como-mapear-midi-controladora-dj-rekordbox-serato", "mapear midi controladora dj", "Cómo Mapear Controles MIDI en Rekordbox, Serato y VirtualDJ", "Asigna botones de Stems, loops o efectos personalizados a cualquier pad o perilla de tu controladora MIDI paso a paso.", ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500"]),
  info("controladoras-dj", "como-ajustar-sensibilidad-jog-wheels-controladora", "ajustar sensibilidad jog wheels dj", "Cómo Ajustar la Sensibilidad y Modo Vinilo de los Jog Wheels", "Diferencia entre jogs capacitivos y mecánicos, calibración de tacto, modo Vinyl vs CDJ y cómo solucionar jogs que se frenan o no responden al tacto.", ["Pioneer DJ DDJ-FLX4", "Numark Mixtrack Platinum FX"]),
  info("controladoras-dj", "como-usar-performance-pads-hot-cue-beat-loop-slicer", "como usar performance pads dj", "Guía de Performance Pads: Hot Cue, Pad FX, Beat Jump y Sampler", "Saca partido a los 8 pads por canal de tu controladora para saltar estrofas, crear redobles, disparar samples y rescatar transiciones.", ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 300 MK2"]),
  info("controladoras-dj", "que-es-el-pitch-bend-y-rango-tempo-dj", "que es pitch bend rango tempo dj", "Qué Es el Pitch Bend, Rango de Tempo (±6%, ±10%, Wide) y Master Tempo", "Aprende por qué elegir un rango de pitch estrecho mejora tu precisión al cuadrar BPM y cómo el Key Lock evita voces agudas antinaturales.", ["Hercules DJControl Inpulse 500"]),
  info("controladoras-dj", "como-limpiar-faders-y-potenciometros-controladora-dj", "limpiar faders controladora dj", "Cómo Limpiar Faders, Crossfader y Perillas de tu Controladora DJ", "Mantenimiento seguro contra polvo y ruidos de rasgado (scratching noise) en faders sin dañar las pistas lubricadas internas.", ["Decksaver cubierta policarbonato"]),
  info("controladoras-dj", "controladora-dj-no-reconoce-ordenador-usb-solucion", "controladora dj no reconoce pc mac", "Mi Controladora DJ No la Reconoce el PC o Mac: 9 Soluciones", "Diagnóstico rápido de cables USB-C de datos vs carga, permisos de micrófono/audio en macOS, drivers ASIO en Windows y puertos con alimentación insuficiente.", ["Pioneer DJ DDJ-FLX4"]),
  info("controladoras-dj", "como-usar-smart-fader-y-smart-cfx-sin-vicios", "smart fader smart cfx rekordbox", "Cómo Usar Smart Fader y Smart CFX sin Perder Técnica Manual", "Descubre qué hacen exactamente los asistentes de mezcla de Pioneer/AlphaTheta y cómo desactivarlos progresivamente para dominar el EQ manual.", ["Pioneer DJ DDJ-FLX4", "AlphaTheta DDJ-FLX2"]),
  info("controladoras-dj", "diferencia-jogs-capacitivos-vs-mecanicos-motorizados", "jogs capacitivos vs mecanicos motorizados", "Jogs Capacitivos vs Mecánicos vs Motorizados: Diferencias Reales", "Cómo influye la tecnología del plato en el back-cueing, el scratch rápido, la resistencia a la humedad en exteriores y el peso del equipo.", ["Hercules DJControl Inpulse T7", "Pioneer DJ DDJ-FLX10"]),
  info("controladoras-dj", "como-configurar-curva-crossfader-para-mezcla-o-scratch", "curva crossfader mezcla scratch", "Cómo Configurar la Curva del Crossfader para Mezcla Suave o Scratch", "Ajuste de corte rápido (sharp cut) para hip-hop y scratch frente a curva lineal o desactivación de crossfader en house y techno.", ["Pioneer DJ DDJ-REV1", "Pioneer DJ DDJ-FLX4"]),
  info("controladoras-dj", "controladora-dj-con-tarjeta-de-sonido-integrada-por-que-importa", "tarjeta sonido integrada controladora dj", "Por Qué Importa la Tarjeta de Sonido Integrada en una Controladora DJ", "Sin interfaz multicanal integrada no puedes hacer preescucha independiente en auriculares: aprende cómo trabajan los 4 canales DAC internos.", ["Hercules DJControl Inpulse 500"]),
  info("controladoras-dj", "como-pinchar-con-ipad-o-iphone-y-controladora-usb", "como pinchar con ipad controladora dj", "Cómo Pinchar con iPad o iPhone Conectado a una Controladora DJ", "Requisitos de adaptador USB-C Power Delivery, carga simultánea para no quedarte sin batería y apps compatibles (djay Pro y Rekordbox Mobile).", ["Reloop Buddy", "AlphaTheta DDJ-FLX2"]),
  info("controladoras-dj", "como-actualizar-firmware-pioneer-alphatheta-hercules", "actualizar firmware controladora dj", "Cómo Actualizar el Firmware de Controladoras Pioneer, AlphaTheta y Hercules", "Protocolo paso a paso sin riesgo de bloqueo para corregir errores USB, mejorar estabilidad MIDI y habilitar funciones nuevas.", ["Pioneer DJ DDJ-FLX4", "AlphaTheta DDJ-GRV6"]),
  info("controladoras-dj", "diferencia-entre-controladora-dj-y-mesa-de-mezclas", "diferencia controladora dj y mesa mezclas", "Diferencia Real entre Controladora DJ, Mesa de Mezclas y Sistema Autónomo", "Guía clara para principiantes sobre qué equipo necesita ordenador, cuál funciona solo con USB y cuál exige reproductores o platos externos.", ["Pioneer DJ DDJ-FLX4", "Denon DJ SC LIVE 4"]),
  info("controladoras-dj", "como-usar-beat-jump-y-slip-mode-en-transiciones", "beat jump slip mode dj", "Cómo Usar Beat Jump y Slip Mode para Transiciones Creativas", "Evita silencios incómodos saltando frases exactas de 8 o 16 tiempos y haz backspins o loops manteniendo la línea temporal intacta con Slip Mode.", ["Pioneer DJ DDJ-FLX10"]),
  info("controladoras-dj", "problemas-alimentacion-usb-controladora-dj-hubs", "hub usb alimentado controladora dj", "Por Qué Tu Controladora se Apaga o Parpadea con un Hub USB", "Consumo real en miliamperios de las controladoras bus-powered, cuándo necesitas hub USB-C con fuente propia y cómo evitar caídas en directo.", ["AlphaTheta DDJ-FLX2", "Pioneer DJ DDJ-FLX4"]),
  info("controladoras-dj", "como-usar-groove-circuit-y-remixes-en-vivo", "groove circuit remix en vivo dj", "Cómo Remezclar Baterías en Directo con Groove Circuit y Stems", "Técnicas prácticas para sustituir la percusión de una canción comercial por un loop de tech-house o afro-house en tiempo real.", ["AlphaTheta DDJ-GRV6"]),
  info("controladoras-dj", "que-revisar-antes-de-comprar-controladora-dj-segunda-mano", "comprar controladora dj segunda mano checklist", "Checklist de 10 Puntos Antes de Comprar una Controladora DJ Usada", "Pruebas obligatorias de faders, botones Play/Cue, puertos USB-B/USB-C, salidas RCA/XLR y desbloqueo de licencia antes de pagar.", ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500"]),
  info("controladoras-dj", "como-configurar-doble-usb-para-b2b-entre-dos-djs", "doble usb b2b dos djs cambio turno", "Cómo Hacer un Cambio de DJ o Sesión B2B con Doble Puerto USB", "Paso a paso para conectar dos portátiles en una controladora con Dual USB sin detener la música ni provocar cortes en la pista.", ["Pioneer DJ DDJ-FLX10", "Pioneer DJ DDJ-REV5"]),
  info("controladoras-dj", "como-proteger-controladora-dj-de-polvo-calor-liquidos", "proteger controladora dj polvo liquidos", "Cómo Proteger tu Controladora DJ del Polvo, Humedad y Derrames", "Hábitos de cabina en casa y eventos al aire libre: cubiertas rígidas, bolsas de sílice, ventilación y qué hacer si cae líquido sobre los faders.", ["Decksaver Pioneer DDJ-FLX4", "UDG Creator Hardcase"]),

  // =========================================================================
  // CLUSTER 2: sistemas-autonomos-reproductores (20 TX + 18 INFO = 38 | 3 images)
  // Subtypes: 2 top-ranking, 10 single-product, 3 product-type, 2 brand, 3 vs-comparison
  // =========================================================================
  tx(
    "sistemas-autonomos-reproductores",
    "top-ranking",
    "mejores-sistemas-dj-todo-en-uno-standalone",
    "mejores sistemas dj todo en uno standalone",
    "Mejores Sistemas DJ Todo en Uno (Standalone sin Ordenador)",
    "Ranking actualizado de sistemas autónomos DJ sin portátil en Amazon: Denon SC LIVE 4, Pioneer XDJ-RX3, Denon Prime 4+, AlphaTheta OMNIS-DUO y Numark Mixstream Pro+.",
    ["Denon DJ SC LIVE 4", "Pioneer DJ XDJ-RX3", "Denon DJ Prime 4+", "AlphaTheta OMNIS-DUO", "Numark Mixstream Pro+"],
    {
      visualBrief:
        "All-in-one standalone DJ console with central color touchscreen waveform display and two USB flash drives plugged in on a sleek dark oak studio desk",
    }
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "top-ranking",
    "mejores-reproductores-dj-usb-cdj-xdj",
    "mejores reproductores dj usb cdj xdj",
    "Mejores Reproductores Multimedia DJ USB (CDJ y XDJ)",
    "Comparamos reproductores modulares profesionales sin PC: Pioneer CDJ-3000, XDJ-1000MK2, XDJ-700 y Denon SC6000 Prime para montar cabinas de club.",
    ["Pioneer DJ CDJ-3000", "Pioneer DJ XDJ-1000MK2", "Pioneer DJ XDJ-700", "Denon DJ SC6000 Prime"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "denon-dj-sc-live-4-analisis",
    "denon dj sc live 4 analisis",
    "Denon DJ SC LIVE 4: Análisis, Streaming Wi-Fi y Opiniones",
    "Análisis a fondo del Denon DJ SC LIVE 4: 4 canales autónomos, Engine DJ OS, altavoces incorporados, Wi-Fi con Amazon Music/Tidal, control DMX y salidas XLR.",
    ["Denon DJ SC LIVE 4", "Pioneer DJ XDJ-RX3", "Numark Mixstream Pro+"],
    {
      visualBrief:
        "Four-channel standalone DJ system with integrated angled speakers and glowing waveform screen resting on a modern warm-lit event booth table",
    }
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "pioneer-xdj-rx3-analisis",
    "pioneer xdj rx3 analisis",
    "Pioneer DJ XDJ-RX3: Análisis del Todo en Uno Estándar Club",
    "Evaluamos la Pioneer DJ XDJ-RX3: pantalla táctil de 10.1 pulgadas, flujo heredado de CDJ-3000 + DJM-900NXS2, Release FX, salidas XLR + Booth y si merece su precio.",
    ["Pioneer DJ XDJ-RX3", "Denon DJ SC LIVE 4", "AlphaTheta XDJ-AZ"],
    {
      visualBrief:
        "Two-channel club-standard standalone DJ unit featuring a crisp 10-inch tilted screen, full rotary FX section, and brushed metal faceplate in a moody home studio",
    }
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "denon-dj-prime-4-plus-analisis",
    "denon dj prime 4 plus analisis",
    "Denon DJ Prime 4+: Análisis, Bahía SSD y Stems Autónomos",
    "Prueba exhaustiva del Denon DJ Prime 4+: pantalla abatible de 10.1\", 4 canales reales, salida Zone independiente, bahía SATA interna y Stems sin ordenador.",
    ["Denon DJ Prime 4+", "AlphaTheta XDJ-AZ", "Denon DJ SC LIVE 4"],
    { day1: true }
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "denon-dj-prime-go-plus-analisis",
    "denon dj prime go plus analisis",
    "Denon DJ Prime GO+: Análisis del Autónomo con Batería",
    "Analizamos el Denon DJ Prime GO+ con batería interna recargable, Wi-Fi, salidas XLR balanceadas y tamaño de mochila para sets al aire libre y preparación en viaje.",
    ["Denon DJ Prime GO+", "AlphaTheta OMNIS-DUO", "Numark Mixstream Pro Go"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "alphatheta-omnis-duo-analisis",
    "alphatheta omnis duo analisis",
    "AlphaTheta OMNIS-DUO: Análisis del Sistema DJ con Batería",
    "Revisión del AlphaTheta OMNIS-DUO: diseño portátil azul índigo, hasta 5 horas de batería, Bluetooth de entrada y salida, USB/SD y compatibilidad con Rekordbox.",
    ["AlphaTheta OMNIS-DUO", "Denon DJ Prime GO+", "Numark Mixstream Pro Go"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "pioneer-xdj-rr-analisis",
    "pioneer xdj rr analisis",
    "Pioneer DJ XDJ-RR: Análisis del Todo en Uno Más Ligero",
    "¿Sigue compensando la Pioneer DJ XDJ-RR? Analizamos su peso de 5.2 kg, pantalla de 7 pulgadas, doble puerto USB, Beat FX esenciales y rivales actuales.",
    ["Pioneer DJ XDJ-RR", "Pioneer DJ XDJ-RX3", "Denon DJ SC LIVE 2"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "alphatheta-xdj-az-analisis",
    "alphatheta xdj az analisis",
    "AlphaTheta XDJ-AZ: Análisis del Nuevo Flagship de 4 Canales",
    "Todo sobre el AlphaTheta XDJ-AZ: 4 canales autónomos, pantalla de 10.1\", SonicLink inalámbrico, Wi-Fi CloudDirectPlay y arquitectura heredada del CDJ-3000.",
    ["AlphaTheta XDJ-AZ", "Pioneer DJ XDJ-RX3", "Denon DJ Prime 4+"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "numark-mixstream-pro-plus-analisis",
    "numark mixstream pro plus analisis",
    "Numark Mixstream Pro+: Análisis con Altavoces y Wi-Fi",
    "Análisis completo del Numark Mixstream Pro+: el sistema standalone más accesible con Engine DJ, altavoces integrados, control Philips Hue/DMX y salidas XLR.",
    ["Numark Mixstream Pro+", "Numark Mixstream Pro Go", "Denon DJ SC LIVE 2"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "numark-mixstream-pro-go-analisis",
    "numark mixstream pro go analisis",
    "Numark Mixstream Pro Go: Análisis Autónomo 100% Sin Cables",
    "Evaluamos el Numark Mixstream Pro Go con batería recargable y altavoces propios: autonomía real al 70% de volumen, calidad del sonido y cuándo elegirlo.",
    ["Numark Mixstream Pro Go", "AlphaTheta OMNIS-DUO", "Denon DJ Prime GO+"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "single-product",
    "pioneer-cdj-3000-analisis",
    "pioneer cdj 3000 analisis",
    "Pioneer DJ CDJ-3000: Análisis del Estándar Mundial de Cabinas",
    "Desgranamos el Pioneer DJ CDJ-3000: doble microprocesador MPU, pantalla HD de 9\", Key Sync, Touch Preview, jog mecánico rediseñado y conectividad Pro DJ Link.",
    ["Pioneer DJ CDJ-3000", "Denon DJ SC6000 Prime", "Pioneer DJ XDJ-1000MK2"]
  ),
  // 3 product-type
  tx(
    "sistemas-autonomos-reproductores",
    "product-type",
    "sistemas-dj-autonomos-con-bateria-recargable",
    "sistemas dj autonomos con bateria",
    "Sistemas DJ Autónomos con Batería para Pinchar al Aire Libre",
    "Comparamos los mejores equipos standalone portátiles con batería interna en Amazon: Numark Mixstream Pro Go, Denon Prime GO+ y AlphaTheta OMNIS-DUO.",
    ["Numark Mixstream Pro Go", "Denon DJ Prime GO+", "AlphaTheta OMNIS-DUO"],
    { day1: true }
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "product-type",
    "sistemas-dj-autonomos-baratos-sin-ordenador",
    "sistemas dj autonomos baratos sin ordenador",
    "Sistemas DJ sin Ordenador Más Económicos que Sí Rinden",
    "Opciones reales para dejar el portátil en casa sin gastar 2.000 euros: Numark Mixstream Pro+, Denon SC LIVE 2, Pioneer XDJ-RR y Denon Prime GO+.",
    ["Numark Mixstream Pro+", "Denon DJ SC LIVE 2", "Pioneer DJ XDJ-RR", "Denon DJ Prime GO+"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "product-type",
    "sistemas-dj-con-streaming-wifi-integrado",
    "sistemas dj con streaming wifi integrado",
    "Equipos DJ Autónomos con Wi-Fi y Streaming (Tidal, Beatport, Amazon)",
    "Qué sistemas standalone permiten cargar millones de temas por Wi-Fi sin portátil y cómo rinden con Beatport, Tidal, SoundCloud Go+ y Apple Music.",
    ["Denon DJ SC LIVE 4", "Denon DJ Prime 4+", "Numark Mixstream Pro+", "AlphaTheta XDJ-AZ"]
  ),
  // 2 brand
  tx(
    "sistemas-autonomos-reproductores",
    "brand",
    "sistemas-denon-dj-prime-sc-live-comparativa",
    "sistemas denon dj prime sc live",
    "Sistemas Denon DJ (Prime y SC Live): Comparativa de Modelos",
    "Comparamos toda la gama autónoma de Denon DJ con Engine OS: Prime GO+, SC LIVE 2, SC LIVE 4, Prime 4+ y reproductores SC6000 Prime.",
    ["Denon DJ Prime GO+", "Denon DJ SC LIVE 2", "Denon DJ SC LIVE 4", "Denon DJ Prime 4+", "Denon DJ SC6000 Prime"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "brand",
    "sistemas-pioneer-xdj-alphatheta-comparativa",
    "sistemas pioneer xdj alphatheta",
    "Sistemas Todo en Uno Pioneer XDJ y AlphaTheta: Cuál Elegir",
    "Guía comparativa de XDJ-RR, XDJ-RX3, OPUS-QUAD, OMNIS-DUO y XDJ-AZ para elegir el equipo Rekordbox autónomo exacto según tu cabina.",
    ["Pioneer DJ XDJ-RR", "Pioneer DJ XDJ-RX3", "Pioneer DJ OPUS-QUAD", "AlphaTheta OMNIS-DUO", "AlphaTheta XDJ-AZ"]
  ),
  // 3 vs-comparison
  tx(
    "sistemas-autonomos-reproductores",
    "vs-comparison",
    "denon-dj-sc-live-4-vs-pioneer-xdj-rx3",
    "denon sc live 4 vs pioneer xdj rx3",
    "Denon DJ SC LIVE 4 vs Pioneer XDJ-RX3: Comparativa Definitiva",
    "4 canales con Wi-Fi y altavoces por mucho menos dinero frente al ecosistema Rekordbox estándar de club y pantalla de 10.1\" de Pioneer XDJ-RX3.",
    ["Denon DJ SC LIVE 4", "Pioneer DJ XDJ-RX3"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "vs-comparison",
    "denon-prime-go-plus-vs-alphatheta-omnis-duo",
    "denon prime go plus vs alphatheta omnis duo",
    "Denon DJ Prime GO+ vs AlphaTheta OMNIS-DUO: Duelo con Batería",
    "Comparamos portabilidad, horas de autonomía, salidas XLR/TRS, lectura de USB Rekordbox y calidad de sonido entre los dos mejores equipos DJ con batería.",
    ["Denon DJ Prime GO+", "AlphaTheta OMNIS-DUO"]
  ),
  tx(
    "sistemas-autonomos-reproductores",
    "vs-comparison",
    "numark-mixstream-pro-plus-vs-denon-sc-live-2",
    "numark mixstream pro plus vs denon sc live 2",
    "Numark Mixstream Pro+ vs Denon SC LIVE 2: ¿Cuál Conviene?",
    "Dos sistemas autónomos con Engine DJ, Wi-Fi y altavoces integrados frente a frente: diferencias en jog wheels, FX tipo club, construcción y precio.",
    ["Numark Mixstream Pro+", "Denon DJ SC LIVE 2"]
  ),
  // 18 INFO in Cluster 2
  info("sistemas-autonomos-reproductores", "como-preparar-exportar-usb-rekordbox-cdj", "como preparar usb rekordbox cdj", "Cómo Preparar y Exportar un USB en Rekordbox para CDJ y XDJ", "Guía paso a paso desde el formateo correcto hasta Sync Manager para que tus playlists, Hot Cues, Memory Cues y beatgrids carguen al instante en cualquier cabina.", ["SanDisk Extreme Pro USB 3.2", "Pioneer DJ XDJ-RX3"], { day1: true }),
  info("sistemas-autonomos-reproductores", "formato-usb-dj-fat32-vs-exfat-vs-hfs-plus", "formato usb dj fat32 exfat hfs", "FAT32 vs exFAT vs HFS+ en Pendrives DJ: Compatibilidad Real", "Qué sistema de archivos lee cada modelo de CDJ-2000NXS2, CDJ-3000, XDJ-RX3 y Denon Prime para evitar el temido mensaje de USB no compatible.", ["SanDisk Extreme Pro USB 3.2", "Samsung BAR Plus"], { day1: true }),
  info("sistemas-autonomos-reproductores", "solucion-error-e-8302-e-8305-cdj-pioneer", "error e-8302 e-8305 cdj pioneer", "Cómo Solucionar los Errores E-8302, E-8305 y E-8306 en CDJ y XDJ", "Causas reales (tasa de muestreo 24-bit/96kHz, WAV mal encapsulado, archivos corruptos o USB lento) y cómo convertir tu librería sin pérdidas antes del bolo.", ["Pioneer DJ XDJ-RX3", "SanDisk Extreme Pro USB 3.2"], { day1: true }),
  info("sistemas-autonomos-reproductores", "que-es-engine-dj-os-como-analizar-biblioteca", "que es engine dj os", "Qué Es Engine DJ OS y Cómo Preparar USBs para Denon y Numark", "Aprende a importar directamente bibliotecas de Rekordbox y Serato en Engine DJ Desktop, exportar a SD/SSD y aprovechar el análisis integrado.", ["Denon DJ SC LIVE 4", "Denon DJ Prime 4+"]),
  info("sistemas-autonomos-reproductores", "como-leer-usb-de-rekordbox-en-equipos-denon-dj", "leer usb rekordbox en denon dj", "Cómo Usar un USB de Rekordbox en Equipos Denon DJ sin Perder Cues", "Cómo funciona la conversión automática on-board de Engine OS, qué detalles del beatgrid revisar y consejos para llevar un solo pendrive universal.", ["Denon DJ SC LIVE 4", "SanDisk Extreme Pro USB 3.2"]),
  info("sistemas-autonomos-reproductores", "memory-cues-vs-hot-cues-en-cdj-y-xdj", "memory cues vs hot cues rekordbox", "Memory Cues vs Hot Cues en CDJ y XDJ: Cómo Combinarlos", "Por qué los DJs de club usan Memory Cues para marcar frases y cuenta atrás de compases mientras reservan los Hot Cues para saltos instantáneos.", ["Pioneer DJ XDJ-RX3"]),
  info("sistemas-autonomos-reproductores", "como-conectar-dos-cdj-con-pro-dj-link-ethernet", "como conectar pro dj link ethernet", "Cómo Conectar Reproductores con Pro DJ Link y Switch Ethernet", "Comparte un único pendrive USB entre 2 o 4 reproductores, sincroniza Quantize/Beat Sync con la mezcladora y elige un switch Gigabit fiable.", ["Pioneer DJ CDJ-3000"]),
  info("sistemas-autonomos-reproductores", "como-instalar-ssd-interno-denon-prime-4", "instalar ssd interno denon prime 4", "Cómo Instalar un Disco SSD SATA de 2.5\" en Denon Prime 4 y 4+", "Guía de compatibilidad de altura, formateo exFAT y carga de miles de pistas WAV/FLAC internas sin depender de pendrives externos.", ["Denon DJ Prime 4+"]),
  info("sistemas-autonomos-reproductores", "como-configurar-my-settings-rekordbox-en-cabina-club", "my settings rekordbox cdj", "Cómo Configurar 'My Settings' en Rekordbox para Llegar y Pinchar", "Guarda tus preferencias de Vinyl Mode, Auto Cue, Quantize, brillo de pantalla y curva de fader en tu USB para cargarlas con un solo botón en cabina.", ["SanDisk Extreme Pro USB 3.2"]),
  info("sistemas-autonomos-reproductores", "cuantos-pendrives-usb-debe-llevar-un-dj-a-un-evento", "pendrives usb respaldo dj", "Cuántos Pendrives USB Debe Llevar un DJ y Cómo Clonar Respaldos", "La regla de 3 memorias USB (Principal, Espejo y Emergencia en FAT32) y cómo verificar integridad de archivos antes de salir de casa.", ["SanDisk Extreme Pro USB 3.2", "Samsung BAR Plus"]),
  info("sistemas-autonomos-reproductores", "sistema-standalone-vs-controladora-con-portatil", "standalone vs controladora con portatil", "Sistema Standalone vs Controladora con Portátil: Ventajas e Inconvenientes", "Comparamos fiabilidad ante cuelgues, velocidad de búsqueda de peticiones, peso de transporte y coste real a 3 años.", ["Denon DJ SC LIVE 4", "Pioneer DJ DDJ-FLX10"]),
  info("sistemas-autonomos-reproductores", "como-usar-touch-preview-y-playlist-bank-cdj-xdj", "touch preview playlist bank cdj xdj", "Cómo Aprovechar Touch Preview y Playlist Bank en CDJ-3000 y XDJ-RX3", "Escucha cualquier canción desde el navegador de pantalla antes de cargarla en el deck y agiliza cambios de género en sesiones largas.", ["Pioneer DJ XDJ-RX3", "Pioneer DJ CDJ-3000"]),
  info("sistemas-autonomos-reproductores", "como-grabar-un-set-directamente-a-usb-en-xdj-y-denon", "grabar set en usb xdj denon", "Cómo Grabar tu Sesión en WAV Directamente al USB en XDJ y Prime", "Ajusta el nivel de grabación Master para evitar distorsión digital, entiende el corte de archivos por tamaño en FAT32 y normaliza después.", ["Pioneer DJ XDJ-RX3", "Denon DJ SC LIVE 4"]),
  info("sistemas-autonomos-reproductores", "que-es-hid-mode-como-usar-cdj-con-serato-traktor", "hid mode cdj serato rekordbox", "Qué Es el Modo HID y Cómo Controlar Software Desde CDJ o XDJ", "Convierte unos CDJ de club en controladores de precisión milimétrica con pantalla nativa para Serato DJ Pro, Rekordbox Performance o Traktor.", ["Pioneer DJ CDJ-3000"]),
  info("sistemas-autonomos-reproductores", "como-pinchar-en-exteriores-con-equipo-dj-bateria", "pinchar exteriores equipo dj bateria", "Guía para Pinchar al Aire Libre con Equipo DJ y Altavoz a Batería", "Cómo emparejar un autónomo portátil con un PA de batería sin latencia Bluetooth usando cables XLR/TRS, autonomía real y protección solar de pantallas.", ["AlphaTheta OMNIS-DUO", "Bose S1 Pro+"]),
  info("sistemas-autonomos-reproductores", "streaming-wifi-en-equipos-standalone-riesgos-directo", "streaming wifi dj eventos riesgos", "Pinchar por Streaming Wi-Fi en Eventos: Riesgos y Cómo Blindarte", "Cuándo usar hotspot 5G, cómo funciona la memoria caché en Engine DJ y Rekordbox Cloud y por qué tus hits clave siempre deben vivir offline en USB.", ["Denon DJ SC LIVE 4", "Numark Mixstream Pro+"]),
  info("sistemas-autonomos-reproductores", "como-ordenar-carpetas-y-etiquetas-my-tag-rekordbox", "organizar musica my tag rekordbox", "Cómo Organizar tu Música con My Tag y Filtros Inteligentes para Club", "Crea etiquetas de energía, ambiente, horario e instrumentación para encontrar la pista perfecta en menos de 10 segundos en pantalla de CDJ.", ["Pioneer DJ XDJ-RX3"]),
  info("sistemas-autonomos-reproductores", "errores-tipicos-primera-vez-pinchando-en-cdj-club", "primera vez pinchando en cdj club", "Primera Vez Pinchando en CDJs de Club: 8 Errores que Debes Evitar", "Desde olvidar el botón Master Tempo o Auto Cue hasta no revisar el switch Phono/Line de la DJM: guía de supervivencia para tu debut.", ["Pioneer DJ XDJ-RX3", "Sennheiser HD 25"]),

  // =========================================================================
  // CLUSTER 3: giradiscos-vinilo-dvs (17 TX + 15 INFO = 32 | 2 images)
  // Subtypes: 2 top-ranking, 8 single-product, 3 product-type, 2 brand, 2 vs-comparison
  // =========================================================================
  tx(
    "giradiscos-vinilo-dvs",
    "top-ranking",
    "mejores-giradiscos-traccion-directa-dj",
    "mejores giradiscos traccion directa dj",
    "Mejores Giradiscos de Tracción Directa para DJ y Scratch",
    "Ranking de los mejores platos DJ de alto par en Amazon: Pioneer PLX-1000, Audio-Technica AT-LP140XP, Reloop RP-7000 MK2, Pioneer PLX-500 y Technics SL-1200MK7.",
    ["Pioneer DJ PLX-1000", "Audio-Technica AT-LP140XP", "Reloop RP-7000 MK2", "Pioneer DJ PLX-500", "Reloop RP-4000 MK2"],
    {
      visualBrief:
        "Pair of black direct-drive DJ turntables with illuminated strobe dots, curved metallic S-tonearms, and matte vinyl records on an oak studio table",
    }
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "top-ranking",
    "mejores-capsulas-y-agujas-dj-vinilo",
    "mejores capsulas y agujas dj vinilo",
    "Mejores Cápsulas y Agujas DJ para Mezcla, Club y Scratch",
    "Comparamos las cápsulas DJ más fiables en Amazon: Ortofon Concorde MKII Mix, Scratch, Club, Digital y Audio-Technica AT-XP3/XP5 según agarre y salida en mV.",
    ["Ortofon Concorde MKII Mix", "Ortofon Concorde MKII Scratch", "Ortofon Concorde MKII Club", "Audio-Technica AT-XP3"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "audio-technica-at-lp140xp-analisis",
    "audio technica at lp140xp analisis",
    "Audio-Technica AT-LP140XP: Análisis del Giradiscos DJ Calidad-Precio",
    "Análisis técnico del Audio-Technica AT-LP140XP: tracción directa de alto par, rango pitch ±8/16/24%, brazo en S con altura ajustable y cápsula AT-XP3 incluida.",
    ["Audio-Technica AT-LP140XP", "Pioneer DJ PLX-500", "Reloop RP-4000 MK2"],
    {
      visualBrief:
        "Detailed editorial close-up of a matte black direct-drive turntable tonearm, counterweight dial, pitch slider, and cartridge resting on a spinning black vinyl groove",
    }
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "pioneer-plx-1000-analisis",
    "pioneer plx 1000 analisis",
    "Pioneer DJ PLX-1000: Análisis del Plato Profesional de Club",
    "Prueba técnica del Pioneer PLX-1000: par motor de 4.5 kgf·cm, aislamiento de vibraciones en chasis pesado, cables RCA desmontables y rango de tempo hasta ±50%.",
    ["Pioneer DJ PLX-1000", "Reloop RP-7000 MK2", "Audio-Technica AT-LP140XP"],
    { day1: true }
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "pioneer-plx-500-analisis",
    "pioneer plx 500 analisis",
    "Pioneer DJ PLX-500: Análisis para Casa, Vinilo y Digitalización",
    "Revisamos el Pioneer PLX-500 con previo Phono integrado y salida USB: ideal para aprender mezcla en vinilo doméstico, grabar discos y usar DVS sin gastar de más.",
    ["Pioneer DJ PLX-500", "Audio-Technica AT-LP140XP", "Audio-Technica AT-LP120XUSB"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "reloop-rp-7000-mk2-analisis",
    "reloop rp 7000 mk2 analisis",
    "Reloop RP-7000 MK2: Análisis del Super OEM de Alto Par",
    "Evaluamos el Reloop RP-7000 MK2: par ajustable hasta 4.5 kgf·cm, doble botón Start/Stop para batalla, salida Phono/Line conmutable y relación valor-rendimiento brutal.",
    ["Reloop RP-7000 MK2", "Pioneer DJ PLX-1000", "Reloop RP-4000 MK2"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "audio-technica-at-lp120xusb-para-dj-analisis",
    "audio technica at lp120xusb para dj",
    "Audio-Technica AT-LP120XUSB para DJ: Análisis Real y Límites",
    "¿Sirve el superventas AT-LP120XUSB para pinchar? Analizamos su par motor, cápsula elíptica AT-VM95E, previo integrado y cuándo conviene subir al AT-LP140XP.",
    ["Audio-Technica AT-LP120XUSB", "Audio-Technica AT-LP140XP", "Pioneer DJ PLX-500"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "reloop-rp-4000-mk2-analisis",
    "reloop rp 4000 mk2 analisis",
    "Reloop RP-4000 MK2: Análisis del Plato de Tracción Directa Asequible",
    "Prueba del Reloop RP-4000 MK2: par de 1.8 kgf·cm, 3 velocidades (33/45/78 RPM), cápsula OM Black incluida y rendimiento en cabina doméstica.",
    ["Reloop RP-4000 MK2", "Audio-Technica AT-LP140XP", "Pioneer DJ PLX-500"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "ortofon-concorde-mkii-mix-analisis",
    "ortofon concorde mkii mix analisis",
    "Ortofon Concorde MKII Mix: Análisis de la Cápsula Todoterreno",
    "Revisamos la Ortofon Concorde MKII Mix: montaje directo sin tornillos, aguja esférica robusta, salida de 6 mV, seguimiento estable y coste de agujas de repuesto.",
    ["Ortofon Concorde MKII Mix", "Ortofon Concorde MKII Scratch", "Audio-Technica AT-XP3"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "single-product",
    "ortofon-concorde-mkii-club-analisis",
    "ortofon concorde mkii club analisis",
    "Ortofon Concorde MKII Club: Análisis para Máxima Fidelidad",
    "Evaluamos la Ortofon Concorde MKII Club con aguja elíptica especial y 8 mV de salida: detalle de estudio, respuesta en sistemas PA grandes y cuidados necesarios.",
    ["Ortofon Concorde MKII Club", "Ortofon Concorde MKII Mix", "Ortofon Concorde MKII Digital"]
  ),
  // 3 product-type
  tx(
    "giradiscos-vinilo-dvs",
    "product-type",
    "giradiscos-dj-baratos-para-empezar-vinilo",
    "giradiscos dj baratos para empezar",
    "Giradiscos DJ Económicos para Empezar a Pinchar con Vinilo",
    "Los platos de tracción directa más asequibles que mantienen estabilidad de pitch real: Pioneer PLX-500, Audio-Technica AT-LP140XP y Reloop RP-4000 MK2.",
    ["Pioneer DJ PLX-500", "Audio-Technica AT-LP140XP", "Reloop RP-4000 MK2"],
    { day1: true }
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "product-type",
    "vinilos-codigo-de-tiempo-dvs-serato-rekordbox",
    "vinilos codigo de tiempo dvs serato rekordbox",
    "Mejores Vinilos de Código de Tiempo (Control Vinyl) para DVS",
    "Comparamos vinilos oficiales Serato Control Vinyl, Rekordbox Control Vinyl RB-VD2 y Traktor Scratch MK2, además de Phase DJ para eliminar agujas.",
    ["Pioneer DJ RB-VD2 Control Vinyl", "Serato Performance Series Control Vinyl", "Traktor Scratch Control Vinyl MK2"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "product-type",
    "mejores-slipmats-patinadores-dj-scratch",
    "mejores slipmats patinadores dj",
    "Mejores Slipmats (Patinadores) DJ para Mezcla Fina y Scratch",
    "Comparamos patinadores de fieltro estándar, neopreno y láminas de teflón Butter Rugs / Dr. Suzuki para conseguir el deslizamiento exacto bajo el vinilo.",
    ["Dr. Suzuki Skratch Slipmats", "Thud Rumble Butter Rugs", "Technics Slipmats fieltro"]
  ),
  // 2 brand
  tx(
    "giradiscos-vinilo-dvs",
    "brand",
    "capsulas-ortofon-concorde-mkii-comparativa",
    "capsulas ortofon concorde mkii",
    "Cápsulas Ortofon Concorde MKII: Mix, DJ, Scratch, Club y Digital",
    "Tabla y guía definitiva para distinguir los 5 modelos de la serie Ortofon Concorde MKII por color, fuerza de apoyo, perfil de aguja y voltaje de salida.",
    ["Ortofon Concorde MKII Mix", "Ortofon Concorde MKII DJ", "Ortofon Concorde MKII Scratch", "Ortofon Concorde MKII Club", "Ortofon Concorde MKII Digital"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "brand",
    "giradiscos-reloop-dj-comparativa",
    "giradiscos reloop dj",
    "Giradiscos Reloop DJ: RP-2000, RP-4000, RP-7000 y RP-8000 MK2",
    "Comparamos toda la línea de tracción directa de Reloop para elegir entre aprendizaje en casa, cabina club Super OEM y pads MIDI integrados.",
    ["Reloop RP-2000 MK2", "Reloop RP-4000 MK2", "Reloop RP-7000 MK2", "Reloop RP-8000 MK2"]
  ),
  // 2 vs-comparison
  tx(
    "giradiscos-vinilo-dvs",
    "vs-comparison",
    "pioneer-plx-500-vs-audio-technica-at-lp140xp",
    "pioneer plx 500 vs audio technica at lp140xp",
    "Pioneer PLX-500 vs Audio-Technica AT-LP140XP: Comparativa Real",
    "Enfrentamos los dos platos de tracción directa más vendidos bajo 400 €/$: par motor, previo Phono integrado, USB, cápsula de serie y estabilidad en mezcla.",
    ["Pioneer DJ PLX-500", "Audio-Technica AT-LP140XP"]
  ),
  tx(
    "giradiscos-vinilo-dvs",
    "vs-comparison",
    "pioneer-plx-1000-vs-reloop-rp-7000-mk2",
    "pioneer plx 1000 vs reloop rp 7000 mk2",
    "Pioneer PLX-1000 vs Reloop RP-7000 MK2: Duelo de Alto Par",
    "Ambos comparten plataforma Super OEM de 4.5 kgf·cm, pero difieren en precio, par ajustable, salida Line y doble Start/Stop: te decimos cuál conviene comprar.",
    ["Pioneer DJ PLX-1000", "Reloop RP-7000 MK2"]
  ),
  // 15 INFO in Cluster 3
  info("giradiscos-vinilo-dvs", "como-calibrar-brazo-giradiscos-dj-contrapeso-antiskating", "calibrar brazo giradiscos dj contrapeso", "Cómo Calibrar el Brazo de un Giradiscos DJ: Contrapeso, VTA y Antiskating", "Guía práctica para equilibrar el brazo en cero, aplicar los gramos exactos de la cápsula (3–4 g) y ajustar antiskating para que la aguja jamás salte.", ["Audio-Technica AT-LP140XP", "Ortofon Concorde MKII Mix"], { day1: true }),
  info("giradiscos-vinilo-dvs", "traccion-directa-vs-correa-giradiscos-dj", "traccion directa vs correa dj", "Tracción Directa vs Tracción por Correa: Por Qué Importa el Par Motor en DJ", "Descubre por qué un plato de correa patina al soltar un cue y cuál es el torque mínimo (kgf·cm) necesario para mezclar house, techno o hacer scratch.", ["Pioneer DJ PLX-1000", "Audio-Technica AT-LP140XP"], { day1: true }),
  info("giradiscos-vinilo-dvs", "que-es-sistema-dvs-digital-vinyl-system-como-funciona", "que es sistema dvs dj", "Qué Es un Sistema DVS y Cómo Pinchar MP3/WAV con Vinilos Reales", "Todo lo necesario para montar DVS con Rekordbox, Serato o Traktor: mezcladora con interfaz certificada, vinilos de código de tiempo y modos Relative vs Absolute.", ["Pioneer DJ DJM-250MK2", "Pioneer DJ RB-VD2 Control Vinyl"], { day1: true }),
  info("giradiscos-vinilo-dvs", "aguja-esferica-vs-eliptica-para-dj-diferencias", "aguja esferica vs eliptica dj", "Aguja Esférica vs Elíptica en DJ: Fidelidad, Agarre y Desgaste del Vinilo", "Cuándo conviene una punta esférica para back-cueing y scratch intensivo frente a una elíptica para extraer máximo detalle agudo en escucha y club.", ["Ortofon Concorde MKII Mix", "Ortofon Concorde MKII Club"]),
  info("giradiscos-vinilo-dvs", "como-limpiar-vinilos-y-agujas-dj-sin-danarlos", "limpiar vinilos y agujas dj", "Cómo Limpiar Discos de Vinilo y Agujas DJ para Eliminar Ruido y Saltos", "Protocolo seguro con cepillo de fibra de carbono, líquido antiestático y cepillado de la punta de atrás hacia adelante sin romper el cantilever.", ["Ortofon Concorde MKII Mix"]),
  info("giradiscos-vinilo-dvs", "como-evitar-acoples-y-vibraciones-giradiscos-en-cabina", "evitar vibraciones acoples giradiscos dj", "Cómo Evitar Acoples de Graves (Feedback) y Vibraciones en Giradiscos", "Técnicas probadas en cabina: aislamiento con patas absorbentes, ubicación respecto a subwoofers y base pesada para que los platos no retumben.", ["Pioneer DJ PLX-1000"]),
  info("giradiscos-vinilo-dvs", "como-montar-capsula-en-portacapsulas-headshell-alineacion", "montar capsula portacapsulas headshell dj", "Cómo Montar y Alinear una Cápsula en un Portacápsulas (Headshell)", "Código de colores de los 4 cablecillos (rojo, verde, blanco, azul), distancia de overhang de 52 mm y cuándo conviene más una Concorde integrada.", ["Audio-Technica AT-XP3"]),
  info("giradiscos-vinilo-dvs", "como-hacer-beatmatching-en-vinilo-sin-pantalla-bpm", "beatmatching en vinilo sin pantalla", "Cómo Aprender Beatmatching en Vinilo de Oído Paso a Paso", "Método progresivo del 'pitch riding', cómo identificar qué disco va adelantado o atrasado y ejercicios diarios de 15 minutos con dos discos.", ["Audio-Technica AT-LP140XP"]),
  info("giradiscos-vinilo-dvs", "colocacion-giradiscos-modo-club-vs-modo-batalla", "giradiscos modo club vs modo batalla", "Colocación de Giradiscos: Posición Club vs Posición Batalla (90 Grados)", "Por qué los turntablistas giran el plato 90 grados para apartar el brazo de la mano del scratch y qué cambia en el acceso al pitch.", ["Reloop RP-7000 MK2"]),
  info("giradiscos-vinilo-dvs", "para-que-sirve-el-cable-de-tierra-gnd-en-giradiscos", "cable tierra gnd giradiscos zumbido", "Para Qué Sirve el Cable de Tierra (GND) y Cómo Quitar el Zumbido Phono", "Explicación eléctrica clara de la señal Phono de bajo voltaje, el tornillo GND en la mezcladora y qué hacer si tu giradiscos tiene tierra interna.", ["Pioneer DJ PLX-500"]),
  info("giradiscos-vinilo-dvs", "como-digitalizar-vinilos-a-wav-con-giradiscos-dj", "digitalizar vinilos a wav giradiscos", "Cómo Digitalizar tus Vinilos a WAV de Alta Calidad sin Saturar", "Configuración de ganancia en -6 dB, frecuencias de muestreo 44.1 kHz / 24 bits y limpieza mínima de clics con software gratuito.", ["Pioneer DJ PLX-500", "Audio-Technica AT-LP120XUSB"]),
  info("giradiscos-vinilo-dvs", "cuando-cambiar-la-aguja-de-tu-giradiscos-dj-senales", "cuando cambiar aguja giradiscos dj", "Cuándo Cambiar la Aguja de tu Giradiscos DJ: 6 Señales Claras", "Horas reales de vida útil (500–800 h), pérdida de agudos, sibilancia en voces y cómo una aguja gastada destruye los surcos de tus vinilos.", ["Ortofon Concorde MKII Mix"]),
  info("giradiscos-vinilo-dvs", "como-ajustar-altura-brazo-vta-giradiscos-dj", "ajustar altura brazo vta giradiscos", "Qué Es el Ajuste VTA (Altura del Brazo) y Cómo Calibrarlo en tu Plato", "Mantén el brazo paralelo al disco al cambiar entre cápsulas altas y bajas o añadir slipmats gruesos para mejorar el tracking.", ["Pioneer DJ PLX-1000", "Reloop RP-7000 MK2"]),
  info("giradiscos-vinilo-dvs", "que-son-los-puntos-estroboscopicos-del-plato-dj", "puntos estroboscopicos plato giradiscos", "Para Qué Sirven los Puntos Estroboscópicos del Borde del Giradiscos", "Aprende a leer las cuatro filas de puntos bajo la luz de neón/LED para comprobar a simple vista si el plato gira exactamente a 0%, +3.3%, +6% o -3.3%.", ["Audio-Technica AT-LP140XP"]),
  info("giradiscos-vinilo-dvs", "como-almacenar-y-transportar-vinilos-sin-doblarlos", "almacenar transportar vinilos sin doblarlos", "Cómo Almacenar y Transportar Discos de Vinilo sin Alabeo ni Calor", "Reglas de almacenamiento vertical, fundas interiores antiestáticas, bolsas de cabina y temperatura crítica que deforma un LP en minutos.", ["UDG maleta vinilos"]),

  // =========================================================================
  // CLUSTER 4: mezcladoras-audio-conexiones (21 TX + 20 INFO = 41 | 2 images)
  // Subtypes: 2 top-ranking, 11 single-product, 4 product-type, 2 brand, 2 vs-comparison
  // =========================================================================
  tx(
    "mezcladoras-audio-conexiones",
    "top-ranking",
    "mejores-mesas-de-mezclas-dj",
    "mejores mesas de mezclas dj",
    "Mejores Mesas de Mezclas DJ (2 y 4 Canales): Ranking Completo",
    "Comparamos las mejores mezcladoras DJ en Amazon por calidad sonora, filtros y DVS: Allen & Heath Xone:96 y Xone:23C, Pioneer DJM-250MK2, DJM-450, DJM-A9 y Numark Scratch.",
    ["Allen & Heath Xone:96", "Pioneer DJ DJM-250MK2", "Pioneer DJ DJM-450", "Allen & Heath Xone:23C", "Pioneer DJ DJM-A9", "Numark Scratch"],
    {
      visualBrief:
        "Four-channel analog and digital club DJ mixer with glowing LED VU meters, smooth channel faders, and rotary filter knobs on a brushed charcoal studio desk",
    }
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "top-ranking",
    "mejores-cables-y-cajas-di-para-cabina-dj",
    "mejores cables y cajas di dj",
    "Mejores Cables de Audio (XLR, TRS, RCA) y Cajas DI para DJ",
    "Selección profesional en Amazon para eliminar zumbidos y caídas de señal: cables Cordial y Hosa, cajas directas Palmer PAN 04 y Behringer Ultra-DI DI400P.",
    ["Cordial cables XLR balanceados", "Hosa RCA a TRS", "Palmer PAN 04 DI Box", "Behringer Ultra-DI DI400P"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "allen-heath-xone-96-analisis",
    "allen heath xone 96 analisis",
    "Allen & Heath Xone:96: Análisis de la Reina Analógica del Techno",
    "Análisis profundo de la Allen & Heath Xone:96: sonido analógico cálido, EQ de 4 bandas, doble filtro VCF con Crunch, doble interfaz USB 32-bit y comparativa.",
    ["Allen & Heath Xone:96", "Allen & Heath Xone:92", "Pioneer DJ DJM-A9"],
    {
      visualBrief:
        "Close-up editorial shot of an analog four-band EQ club DJ mixer featuring brushed steel faceplate, warm amber illumination, and dual VCF filter knobs",
    }
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "pioneer-djm-250mk2-analisis",
    "pioneer djm 250mk2 analisis",
    "Pioneer DJ DJM-250MK2: Análisis 2 Canales con Rekordbox DVS",
    "Evaluamos la Pioneer DJM-250MK2: crossfader Magvel, filtros Sound Color FX por canal, salidas XLR balanceadas y tarjeta USB integrada para vinilo DVS.",
    ["Pioneer DJ DJM-250MK2", "Allen & Heath Xone:23C", "Numark Scratch"],
    { day1: true }
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "pioneer-djm-450-analisis",
    "pioneer djm 450 analisis",
    "Pioneer DJ DJM-450: Análisis con Beat FX y Envío/Retorno USB",
    "Prueba de la Pioneer DJM-450 de 2 canales: efectos sincronizados al BPM heredados de la serie club, Magvel Fader, Rekordbox DVS y salida XLR profesional.",
    ["Pioneer DJ DJM-450", "Pioneer DJ DJM-250MK2", "Allen & Heath Xone:23C"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "pioneer-djm-750mk2-analisis",
    "pioneer djm 750mk2 analisis",
    "Pioneer DJ DJM-750MK2: Análisis de la 4 Canales para Casa y Club",
    "Analizamos la Pioneer DJM-750MK2: 4 canales con diseño de club, Beat FX, Sound Color FX, envío/retorno independiente y licencia Rekordbox DVS por mucho menos que la A9.",
    ["Pioneer DJ DJM-750MK2", "Pioneer DJ DJM-A9", "Allen & Heath Xone:43C"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "pioneer-djm-a9-analisis",
    "pioneer djm a9 analisis",
    "Pioneer DJ DJM-A9: Análisis del Estándar Club de 4 Canales",
    "Todo sobre la Pioneer DJM-A9: conversores ESS de 32 bits, doble salida independiente de auriculares para B2B, Center Lock en filtros y entrada Bluetooth asignable.",
    ["Pioneer DJ DJM-A9", "Allen & Heath Xone:96", "Pioneer DJ DJM-750MK2"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "pioneer-djm-s5-analisis",
    "pioneer djm s5 analisis",
    "Pioneer DJ DJM-S5: Análisis Mezcladora de Batalla para Serato",
    "Evaluamos la Pioneer DJM-S5 con alimentación por USB-C, Magvel Fader Pro ajustable, Scratch Cutter y desbloqueo completo de Serato DJ Pro y DVS.",
    ["Pioneer DJ DJM-S5", "Numark Scratch", "Pioneer DJ DJM-S7"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "allen-heath-xone-23-y-23c-analisis",
    "allen heath xone 23 23c analisis",
    "Allen & Heath Xone:23 y Xone:23C: Análisis Analógico 2+2",
    "Comparamos la Xone:23 pura y la Xone:23C con tarjeta USB interna: filtro VCF resonante, EQ total kill, bucle FX externo y sonido británico en casa.",
    ["Allen & Heath Xone:23", "Allen & Heath Xone:23C", "Pioneer DJ DJM-250MK2"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "allen-heath-xone-92-analisis",
    "allen heath xone 92 analisis",
    "Allen & Heath Xone:92: Análisis del Clásico Analógico Renovado",
    "Por qué la Xone:92 sigue reinando en cabinas de vinilo y electrónica: EQ de 4 bandas, doble filtro analógico legendario y diferencias frente a la Xone:96.",
    ["Allen & Heath Xone:92", "Allen & Heath Xone:96", "Allen & Heath Xone:43C"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "numark-scratch-analisis",
    "numark scratch analisis",
    "Numark Scratch: Análisis de la Mezcladora DVS Más Vendida",
    "Prueba de la Numark Scratch con crossfader InnoFADER, palancas FX, 8 pads de rendimiento y desbloqueo incluido de Serato DJ Pro + DVS al mejor precio.",
    ["Numark Scratch", "Pioneer DJ DJM-S5", "Pioneer DJ DJM-250MK2"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "omnitronic-trm-202-mk3-analisis",
    "omnitronic trm 202 mk3 analisis",
    "Omnitronic TRM-202 MK3: Análisis de la Mezcladora Rotativa Asequible",
    "Analizamos la mezcladora rotativa superventas en Amazon: potenciómetros ALPS de tacto mantequilloso, aislador master de 3 bandas y salidas XLR para house y disco.",
    ["Omnitronic TRM-202 MK3", "Omnitronic TRM-402", "Allen & Heath Xone:23"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "single-product",
    "reloop-rmx-95-analisis",
    "reloop rmx 95 analisis",
    "Reloop RMX-95: Análisis Mezcladora Club 4+1 con Doble USB",
    "Evaluación de la Reloop RMX-95: doble interfaz de audio USB para cambios de DJ, compatibilidad djay Pro Neural Mix, efectos digitales y construcción robusta.",
    ["Reloop RMX-95", "Pioneer DJ DJM-750MK2", "Allen & Heath Xone:43C"]
  ),
  // 4 product-type
  tx(
    "mezcladoras-audio-conexiones",
    "product-type",
    "mezcladoras-dj-2-canales-casa-dvs",
    "mezcladoras dj 2 canales",
    "Mejores Mezcladoras DJ de 2 Canales para Vinilo, Casa y DVS",
    "Comparativa enfocada en cabinas de 2 canales: Pioneer DJM-250MK2, DJM-450, Allen & Heath Xone:23C, Numark Scratch y Numark M2/M4.",
    ["Pioneer DJ DJM-250MK2", "Allen & Heath Xone:23C", "Pioneer DJ DJM-450", "Numark Scratch"],
    { day1: true }
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "product-type",
    "mezcladoras-dj-4-canales-club-techno",
    "mezcladoras dj 4 canales",
    "Mejores Mezcladoras DJ de 4 Canales para Club, Techno y House",
    "Comparamos las mejores mesas de 4 canales en Amazon: Allen & Heath Xone:96, Xone:92, Pioneer DJM-A9, DJM-750MK2 y Reloop RMX-95.",
    ["Allen & Heath Xone:96", "Pioneer DJ DJM-A9", "Pioneer DJ DJM-750MK2", "Reloop RMX-95"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "product-type",
    "mezcladoras-dj-rotativas-rotary-mixers",
    "mezcladoras dj rotativas rotary",
    "Mejores Mezcladoras DJ Rotativas (Rotary Mixers) Calidad-Precio",
    "El resurgir de la mezcla con potenciómetros giratorios e Isolator Master: comparamos Omnitronic TRM-202 MK3, TRM-402, Union Audio y AlphaTheta Euphonia.",
    ["Omnitronic TRM-202 MK3", "Omnitronic TRM-402", "AlphaTheta Euphonia"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "product-type",
    "mezcladoras-dj-batalla-scratch-serato",
    "mezcladoras dj batalla scratch",
    "Mejores Mezcladoras DJ de Batalla para Scratch y Turntablism",
    "Mesas diseñadas para cortes limpios y Stems: Numark Scratch, Pioneer DJM-S5, DJM-S7, DJM-S11 y Rane Seventy.",
    ["Numark Scratch", "Pioneer DJ DJM-S5", "Pioneer DJ DJM-S7", "Rane Seventy"]
  ),
  // 2 brand
  tx(
    "mezcladoras-audio-conexiones",
    "brand",
    "mezcladoras-allen-heath-xone-comparativa",
    "mezcladoras allen heath xone",
    "Mezcladoras Allen & Heath Xone: 23, 23C, 43C, 92 y 96 Comparadas",
    "Guía definitiva de la familia Xone en Amazon: qué aporta el filtro VCF analógico, cuándo pasar de 3 a 4 bandas de EQ y qué modelo elegir.",
    ["Allen & Heath Xone:23", "Allen & Heath Xone:23C", "Allen & Heath Xone:43C", "Allen & Heath Xone:92", "Allen & Heath Xone:96"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "brand",
    "mezcladoras-pioneer-djm-comparativa-modelos",
    "mezcladoras pioneer djm",
    "Mezcladoras Pioneer DJM: Comparativa Completa de la Serie",
    "Diferencias claras entre DJM-250MK2, DJM-450, DJM-750MK2, DJM-A9 y la rama de batalla DJM-S5/S7/S11 para acertar en tu inversión.",
    ["Pioneer DJ DJM-250MK2", "Pioneer DJ DJM-450", "Pioneer DJ DJM-750MK2", "Pioneer DJ DJM-A9", "Pioneer DJ DJM-S5"]
  ),
  // 2 vs-comparison
  tx(
    "mezcladoras-audio-conexiones",
    "vs-comparison",
    "pioneer-djm-250mk2-vs-allen-heath-xone-23c",
    "pioneer djm 250mk2 vs allen heath xone 23c",
    "Pioneer DJM-250MK2 vs Allen & Heath Xone:23C: ¿Cuál Suena Mejor?",
    "Enfrentamos dos mesas de 2 canales con USB: Magvel Fader y Rekordbox DVS directo en Pioneer frente al sonido analógico y filtro VCF de Allen & Heath.",
    ["Pioneer DJ DJM-250MK2", "Allen & Heath Xone:23C"]
  ),
  tx(
    "mezcladoras-audio-conexiones",
    "vs-comparison",
    "allen-heath-xone-92-vs-xone-96",
    "allen heath xone 92 vs xone 96",
    "Allen & Heath Xone:92 vs Xone:96: Todas las Diferencias Reales",
    "Analizamos doble tarjeta USB 32-bit, Crunch armónico, doble salida de auriculares y curva de faders para saber si compensa pagar el extra de la Xone:96.",
    ["Allen & Heath Xone:92", "Allen & Heath Xone:96"]
  ),
  // 20 INFO in Cluster 4
  info("mezcladoras-audio-conexiones", "como-conectar-controladora-dj-altavoces-mesa-mezclas", "como conectar controladora dj altavoces", "Cómo Conectar una Controladora DJ a Altavoces Activos o Mesa de Mezclas", "Diagrama completo paso a paso: salidas Master RCA, Jack TRS y XLR hacia monitores activos o canales de línea de una consola externa sin distorsión.", ["Cordial cables XLR", "Pioneer DJ DM-50D"], { day1: true }),
  info("mezcladoras-audio-conexiones", "orden-correcto-encendido-apagado-cabina-dj", "orden encendido apagado cabina dj", "Orden Correcto de Encendido y Apagado en una Cabina DJ (Evita Golpes)", "La regla de oro del audio profesional: de la fuente al altavoz para encender y del altavoz a la fuente para apagar, protegiendo tus tweeters y woofers.", ["Brennenstuhl regleta proteccion"], { day1: true }),
  info("mezcladoras-audio-conexiones", "estructura-de-ganancia-gain-staging-dj-sin-rojo", "estructura ganancia gain staging dj", "Estructura de Ganancia (Gain Staging) en DJ: Por Qué Nunca Tocar el Rojo", "Aprende a equilibrar Trim/Gain, faders y Master Out manteniendo los vúmetros en verde/ámbar para conseguir un sonido más potente, limpio y con headroom.", ["Allen & Heath Xone:96", "Pioneer DJ DJM-450"], { day1: true }),
  info("mezcladoras-audio-conexiones", "cables-balanceados-xlr-trs-vs-no-balanceados-rca", "cables balanceados xlr trs vs rca", "Cables Balanceados (XLR / TRS) vs No Balanceados (RCA) en Cabina DJ", "Por qué un cable RCA pierde señal y capta interferencias pasados 3–5 metros y cómo funciona la cancelación de ruido en líneas balanceadas.", ["Cordial cable XLR balanceado", "Hosa cable RCA TRS"], { day1: true }),
  info("mezcladoras-audio-conexiones", "como-eliminar-ruido-de-masa-zumbido-cabina-dj", "eliminar ruido masa zumbido cabina dj", "Cómo Eliminar el Ruido de Masa (Ground Loop Hum) y Zumbidos en tu Cabina", "Diagnóstico y solución definitiva del zumbido de 50/60 Hz: regleta única, aislador de masa, cargadores de portátil y cajas DI con Ground Lift.", ["Behringer Ultra-DI DI400P", "Palmer PAN 04"]),
  info("mezcladoras-audio-conexiones", "por-que-no-conectar-linea-dj-en-phono-ni-phantom-48v", "linea dj entrada phono phantom 48v", "Por Qué Nunca Conectar tu Controladora en Entrada Phono o con Phantom +48V", "Diferencia de voltaje y curva RIAA en entradas Phono y el riesgo real de quemar la salida de tu controladora si activas +48V en un canal de micro.", ["Palmer PAN 04 DI Box"]),
  info("mezcladoras-audio-conexiones", "que-es-una-caja-di-box-cuando-la-necesita-un-dj", "que es caja di box para dj", "Qué Es una Caja Directa (DI Box) y Cuándo la Necesita un DJ", "Convierte salidas RCA no balanceadas de tu controladora en líneas XLR balanceadas listas para tiradas de 20 metros a una mesa de PA.", ["Palmer PAN 04 DI Box", "Behringer Ultra-DI DI400P"]),
  info("mezcladoras-audio-conexiones", "como-conectar-microfono-controladora-dj-sin-acoples", "conectar microfono controladora dj sin acoples", "Cómo Conectar un Micrófono a tu Cabina DJ y Usar Talkover sin Acoples", "Micrófono dinámico cardioide vs condensador, ubicación detrás de los altavoces, corte de graves y ajuste de atenuación Talkover para animar fiestas.", ["Shure SM58 microfono dinamico"]),
  info("mezcladoras-audio-conexiones", "como-configurar-salida-booth-out-independiente-master", "salida booth out independiente master dj", "Cómo Configurar la Salida Booth Out Independiente del Master Out", "Controla el volumen de tus monitores de cabina sin alterar lo que escucha el público en pista y evita el retardo acústico de salas grandes.", ["Pioneer DJ XDJ-RX3", "Pioneer DJ DJM-450"]),
  info("mezcladoras-audio-conexiones", "ecualizacion-isolator-vs-eq-estandar-mezcladora-dj", "ecualizacion isolator vs eq estandar dj", "EQ Isolator (Corte Total) vs Ecualizador Estándar en Mesas DJ", "Diferencia práctica entre atenuar -26 dB y silenciar completamente (-∞ dB) una banda de frecuencia durante transiciones largas.", ["Allen & Heath Xone:96", "Pioneer DJ DJM-450"]),
  info("mezcladoras-audio-conexiones", "como-hacer-bass-swap-intercambio-graves-limpio", "bass swap intercambio graves dj", "Cómo Hacer el Intercambio de Graves (Bass Swap) sin Embarrar la Mezcla", "La técnica esencial de ecualización de 3 bandas para evitar cancelaciones de fase y choques de subgraves al solapar dos bombos.", ["Pioneer DJ DDJ-FLX4", "Allen & Heath Xone:23C"]),
  info("mezcladoras-audio-conexiones", "mezcladora-analogica-vs-digital-diferencias-sonido", "mezcladora analogica vs digital dj", "Mezcladora DJ Analógica vs Digital: Diferencias Reales de Sonido y Flujo", "Cuándo se nota la saturación armónica cálida de una Xone analógica frente a los Beat FX sincronizados por reloj digital de una Pioneer DJM.", ["Allen & Heath Xone:96", "Pioneer DJ DJM-A9"]),
  info("mezcladoras-audio-conexiones", "como-usar-filtros-paso-alto-hpf-y-paso-bajo-lpf", "filtros paso alto hpf paso bajo lpf dj", "Cómo Usar los Filtros HPF y LPF y la Resonancia sin Vaciar la Pista", "Domina el barrido de filtro en subidas, cortes de tensión y salidas limpias evitando picos agudos molestos con demasiada resonancia.", ["Allen & Heath Xone:23", "Pioneer DJ DJM-250MK2"]),
  info("mezcladoras-audio-conexiones", "como-conectar-pedales-efectos-send-return-mezcladora-dj", "conectar pedales efectos send return dj", "Cómo Conectar Pedales de Reverb y Delay por Send/Return a tu Mesa DJ", "Ruteo paso a paso de efectos externos (Boss, Strymon, Eventide) en mezcladoras con bucle auxiliar como Xone:96 o DJM-750MK2.", ["Allen & Heath Xone:96", "Pioneer DJ DJM-750MK2"]),
  info("mezcladoras-audio-conexiones", "como-conectar-dos-controladoras-a-una-misma-mesa-pa", "conectar dos controladoras misma mesa pa", "Cómo Conectar Dos Controladoras DJ a un Mismo Equipo de Sonido sin Cortes", "Usa un pequeño mezclador auxiliar de sub-mezcla para enlazar dos DJs seguidos en una boda o fiesta privada sin desconectar cables.", ["Mackie Mix5 mezclador compacto"]),
  info("mezcladoras-audio-conexiones", "que-son-los-conectores-ts-trs-xlr-rca-guia-visual", "conectores audio ts trs xlr rca dj", "Guía de Conectores de Audio DJ: TS, TRS, XLR, RCA y Speakon Explicados", "Cómo reconocer a simple vista un Jack mono TS de un TRS balanceado/estéreo y qué adaptadores llevar siempre en tu maleta de cables.", ["Cordial cables XLR", "Hosa adaptadores audio"]),
  info("mezcladoras-audio-conexiones", "como-usar-ecualizador-4-bandas-xone-en-techno-house", "ecualizador 4 bandas xone dj", "Cómo Dominar el Ecualizador de 4 Bandas (High, Mid-Hi, Mid-Lo, Low)", "Separa las vocales y sintetizadores del cuerpo del bombo utilizando los dos potenciómetros de medios para mezclas quirúrgicas.", ["Allen & Heath Xone:96", "Allen & Heath Xone:92"]),
  info("mezcladoras-audio-conexiones", "diferencia-salida-rec-out-master-out-y-booth-out", "rec out vs master out vs booth out dj", "Diferencia entre Master Out, Booth Out y Rec Out en tu Mezcladora DJ", "Por qué grabar desde Rec Out te protege de los cambios de volumen del potenciómetro Master durante una sesión en vivo.", ["Tascam DR-05X", "Pioneer DJ DJM-450"]),
  info("mezcladoras-audio-conexiones", "como-conectar-subwoofer-activo-desde-mezcladora-dj", "conectar subwoofer activo mezcladora dj", "Cómo Conectar un Subwoofer Activo y Dos Tops PA Desde tu Cabina DJ", "Flujo correcto usando el crossover integrado del subwoofer (Master -> Sub In -> High-Pass Out -> Tops) para multiplicar la claridad y pegada.", ["Electro-Voice ZLX-12P-G2", "Cordial cable XLR"]),
  info("mezcladoras-audio-conexiones", "que-es-el-headroom-y-limitador-en-audio-dj", "que es headroom y limitador dj", "Qué Es el Headroom y Cómo Actúa el Limitador en Clubes y Eventos", "Por qué subir todos los potenciómetros al máximo hace que el sonido suene más apagado y fatigoso cuando salta el limitador de la sala.", ["Pioneer DJ DJM-A9"]),

  // =========================================================================
  // CLUSTER 5: altavoces-monitores-pa (23 TX + 18 INFO = 41 | 3 images)
  // Subtypes: 2 top-ranking, 12 single-product, 4 product-type, 2 brand, 3 vs-comparison
  // =========================================================================
  tx(
    "altavoces-monitores-pa",
    "top-ranking",
    "mejores-monitores-activos-dj-casa",
    "mejores monitores activos dj casa",
    "Mejores Monitores Activos para DJ en Casa: Calidad-Precio",
    "Comparamos los mejores monitores de cabina para habitación y home studio en Amazon: Pioneer DM-50D, DM-40D, KRK Rokit 5, Yamaha HS5, Adam T5V y JBL 305P MkII.",
    ["Pioneer DJ DM-50D", "Pioneer DJ DM-40D", "KRK Rokit 5 G4", "Yamaha HS5", "Adam Audio T5V", "JBL 305P MkII"],
    {
      visualBrief:
        "Pair of active five-inch DJ studio monitors with warm kevlar woofer cones sitting on acoustic isolation pads framing a modern home DJ table",
    }
  ),
  tx(
    "altavoces-monitores-pa",
    "top-ranking",
    "mejores-altavoces-pa-activos-dj-eventos",
    "mejores altavoces pa activos dj eventos",
    "Mejores Altavoces PA Activos para DJ Móvil, Bodas y Fiestas",
    "Ranking real de altavoces autoamplificados PA en Amazon según SPL y durabilidad: Electro-Voice ZLX-12P-G2, Alto TS412, Mackie Thump215, JBL EON715 y QSC K12.2.",
    ["Electro-Voice ZLX-12P-G2", "Alto Professional TS412", "Mackie Thump215", "JBL EON715", "QSC K12.2"],
    {
      visualBrief:
        "Two professional 12-inch active PA DJ speakers mounted on sturdy black tripods inside a sunlit private event hall ready for soundcheck",
    }
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "pioneer-dm-50d-analisis",
    "pioneer dm 50d analisis",
    "Pioneer DJ DM-50D (y DM-50D-BT): Análisis de los Monitores 5\"",
    "Evaluamos los Pioneer DJ DM-50D con cono de 5 pulgadas, selector físico Modo DJ/Producción, entradas TRS + RCA y versión Bluetooth frente a KRK y DM-40D.",
    ["Pioneer DJ DM-50D", "Pioneer DJ DM-40D", "KRK Rokit 5 G4"],
    {
      visualBrief:
        "Editorial close-up of sleek matte black 5-inch active DJ desk monitors angled toward the listener beside coiled TRS audio cables on a minimalist wooden desk",
    }
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "pioneer-dm-40d-analisis",
    "pioneer dm 40d analisis",
    "Pioneer DJ DM-40D: Análisis de los Monitores Compactos Más Vendidos",
    "Análisis de los Pioneer DM-40D (4 pulgadas): potencia real en escritorios pequeños, difusores convexos DECO, modo DJ y versión DM-40D-BT con Bluetooth.",
    ["Pioneer DJ DM-40D", "Pioneer DJ DM-50D", "PreSonus Eris 3.5"],
    { day1: true }
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "krk-rokit-5-analisis",
    "krk rokit 5 analisis",
    "KRK Rokit 5 (G4 / G5): Análisis para DJ de Electrónica y Urbano",
    "Prueba de los icónicos monitores KRK Rokit 5 de cono amarillo Kevlar: respuesta de subgraves, pantalla LCD con 25 ajustes DSP de sala y entradas XLR/TRS.",
    ["KRK Rokit 5 G4", "KRK Classic 5", "Yamaha HS5"],
    { day1: true }
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "yamaha-hs5-para-dj-analisis",
    "yamaha hs5 para dj analisis",
    "Yamaha HS5 para DJ y Producción: Análisis Honesto de Respuesta",
    "¿Convienen los Yamaha HS5 para pinchar en casa? Analizamos su respuesta plana, precisión en medios, ausencia de coloración en graves y cuándo elegir HS7.",
    ["Yamaha HS5", "Yamaha HS7", "KRK Rokit 5 G4"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "adam-audio-t5v-analisis",
    "adam audio t5v analisis",
    "Adam Audio T5V: Análisis con Tweeter de Cinta U-ART para DJ",
    "Evaluamos los Adam Audio T5V: agudos cristalinos sin fatiga en sesiones largas, bajos profundos hasta 45 Hz y excelente relación calidad-precio en Amazon.",
    ["Adam Audio T5V", "KRK Rokit 5 G4", "JBL 305P MkII"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "presonus-eris-3-5-y-4-5-para-dj-analisis",
    "presonus eris 3.5 4.5 para dj",
    "PreSonus Eris 3.5 y 4.5 BT: Análisis para Cabinas Económicas",
    "Prueba de los monitores más asequibles en Amazon para empezar a pinchar en escritorio: alcance en graves, entradas TRS/RCA y comparación directa con Pioneer DM-40D.",
    ["PreSonus Eris 3.5", "PreSonus Eris 4.5 BT", "Pioneer DJ DM-40D"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "jbl-eon715-analisis",
    "jbl eon715 analisis",
    "JBL EON715: Análisis del Altavoz PA 15\" para Fiestas y Eventos",
    "Análisis técnico del JBL EON715: 650 W RMS / 1300 W pico, 128 dB SPL, pantalla LCD con DSP dbx anti-feedback, Bluetooth 5.0 y rendimiento sin subwoofer.",
    ["JBL EON715", "Mackie Thump215", "Alto Professional TS415"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "mackie-thump215-analisis",
    "mackie thump215 analisis",
    "Mackie Thump215: Análisis del PA Todoterreno Calidad-Precio",
    "Evaluamos el Mackie Thump215 (1400 W pico, 129 dB SPL): modo Music Ducking para micrófono, eliminador de acoples, peso contenido y pegada en eventos móviles.",
    ["Mackie Thump215", "JBL EON715", "Alto Professional TS415"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "alto-professional-ts412-analisis",
    "alto professional ts412 analisis",
    "Alto Professional TS412: Análisis del PA 12\" Más Buscado",
    "Prueba del Alto TS412: 1250 W RMS reales (2500 W pico), mezclador de 3 canales, app de ecualización Bluetooth y por qué es favorito entre DJs de bodas.",
    ["Alto Professional TS412", "Electro-Voice ZLX-12P-G2", "Mackie Thump212"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "electro-voice-zlx-12p-g2-analisis",
    "electro voice zlx 12p g2 analisis",
    "Electro-Voice ZLX-12P-G2: Análisis del Nuevo Referente PA 12\"",
    "Revisamos la segunda generación del Electro-Voice ZLX-12P-G2: 127 dB SPL, mezclador digital Dynacord integrado, app QuickSmart y nitidez vocal superior.",
    ["Electro-Voice ZLX-12P-G2", "Alto Professional TS412", "QSC K12.2"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "qsc-k12-2-analisis",
    "qsc k12 2 analisis",
    "QSC K12.2: Análisis del Altavoz Activo PA de Gama Profesional",
    "Evaluación completa del QSC K12.2 (2000 W Clase D, 132 dB SPL, garantía de 6 años): cuándo merece la inversión para DJs profesionales con bolos cada semana.",
    ["QSC K12.2", "Electro-Voice ZLX-12P-G2", "JBL EON715"]
  ),
  tx(
    "altavoces-monitores-pa",
    "single-product",
    "bose-s1-pro-plus-para-dj-analisis",
    "bose s1 pro plus para dj",
    "Bose S1 Pro+ para DJ: Análisis del PA Portátil con Batería",
    "Analizamos el Bose S1 Pro+ en ceremonias, cócteles y sets exteriores: 11 horas de batería, 6.5 kg de peso, auto-EQ según posición y cobertura real de personas.",
    ["Bose S1 Pro+", "Mackie Thump GO", "JBL PartyBox Stage 320"]
  ),
  // 4 product-type
  tx(
    "altavoces-monitores-pa",
    "product-type",
    "monitores-dj-pequenos-habitacion-escritorio",
    "monitores dj habitacion pequena",
    "Mejores Monitores DJ Compactos (3.5\" a 5\") para Habitaciones Pequeñas",
    "Cómo evitar bolas de graves en dormitorios de menos de 12 m²: comparamos Pioneer DM-40D, PreSonus Eris 3.5, Edifier MR4 y KRK Classic 5.",
    ["Pioneer DJ DM-40D", "PreSonus Eris 3.5", "Edifier MR4", "KRK Classic 5"]
  ),
  tx(
    "altavoces-monitores-pa",
    "product-type",
    "altavoces-pa-con-bateria-para-dj-aire-libre",
    "altavoces pa con bateria para dj",
    "Altavoces PA con Batería para DJ en Exteriores, Terrazas y Cócteles",
    "Comparamos sistemas autoamplificados sin enchufe y entrada cableada sin latencia: Bose S1 Pro+, Mackie Thump GO, JBL EON ONE Compact y PartyBox Stage 320.",
    ["Bose S1 Pro+", "Mackie Thump GO", "JBL EON ONE Compact", "JBL PartyBox Stage 320"]
  ),
  tx(
    "altavoces-monitores-pa",
    "product-type",
    "mejores-subwoofers-activos-15-18-dj-movil",
    "subwoofers activos para dj movil",
    "Mejores Subwoofers Activos (12\", 15\" y 18\") para DJ Móvil",
    "Añade subgraves físicos a tus tops PA sin reventar la espalda: comparamos Electro-Voice ELX200-18SP, Alto TS15S, Mackie Thump115S y JBL EON718S.",
    ["Alto Professional TS15S", "Mackie Thump115S", "Electro-Voice ELX200-18SP", "JBL EON718S"]
  ),
  tx(
    "altavoces-monitores-pa",
    "product-type",
    "soportes-y-espumas-aislantes-monitores-dj",
    "soportes espumas aislantes monitores dj",
    "Mejores Soportes, Trípodes y Espumas Aislantes para Altavoces DJ",
    "Desacopla tus monitores del escritorio y eleva tus PA a la altura del oído: comparamos IsoAcoustics ISO-155, Gravity SP 3202, trípodes Gravity y espumas Adam Hall.",
    ["IsoAcoustics ISO-155", "Gravity SP 5211 tripodes PA", "Adam Hall espumas aislantes"]
  ),
  // 2 brand
  tx(
    "altavoces-monitores-pa",
    "brand",
    "monitores-pioneer-dj-dm-y-vm-comparativa",
    "monitores pioneer dj dm vm",
    "Monitores Pioneer DJ Series DM y VM: Comparativa Completa",
    "Comparamos DM-40D, DM-50D, VM-50, VM-70 y VM-80 para saber cuándo bastan los DM domésticos y cuándo necesitas los VM con DSP de 16 ajustes.",
    ["Pioneer DJ DM-40D", "Pioneer DJ DM-50D", "Pioneer DJ VM-50", "Pioneer DJ VM-70"]
  ),
  tx(
    "altavoces-monitores-pa",
    "brand",
    "altavoces-jbl-pa-para-dj-comparativa",
    "altavoces jbl pa dj",
    "Altavoces JBL para DJ: IRX, EON700, PRX y PartyBox Comparados",
    "Guía clara para no confundir altavoces domésticos PartyBox con líneas PA profesionales JBL IRX112BT, EON712/715 y sistemas de columna IRX One.",
    ["JBL IRX112BT", "JBL EON715", "JBL IRX One", "JBL PartyBox Stage 320"]
  ),
  // 3 vs-comparison
  tx(
    "altavoces-monitores-pa",
    "vs-comparison",
    "pioneer-dm-40d-vs-pioneer-dm-50d",
    "pioneer dm 40d vs pioneer dm 50d",
    "Pioneer DM-40D vs DM-50D: ¿Merece la Pena el Salto a 5 Pulgadas?",
    "Diferencias reales en cuerpo de graves, entrada balanceada Jack TRS (ausente en DM-40D), tamaño en escritorio y precio en Amazon.",
    ["Pioneer DJ DM-40D", "Pioneer DJ DM-50D"]
  ),
  tx(
    "altavoces-monitores-pa",
    "vs-comparison",
    "krk-rokit-5-vs-yamaha-hs5-para-dj",
    "krk rokit 5 vs yamaha hs5 para dj",
    "KRK Rokit 5 vs Yamaha HS5 para DJ: Graves Contundentes vs Plano",
    "Enfrentamos los dos monitores de 5 pulgadas más famosos del mundo pensando específicamente en sesiones DJ y producción electrónica/urbana.",
    ["KRK Rokit 5 G4", "Yamaha HS5"]
  ),
  tx(
    "altavoces-monitores-pa",
    "vs-comparison",
    "alto-ts412-vs-electro-voice-zlx-12p-g2",
    "alto ts412 vs electro voice zlx 12p g2",
    "Alto TS412 vs Electro-Voice ZLX-12P-G2: Mejor PA 12\" para DJ",
    "Comparamos potencia bruta, claridad a alto volumen, app de control, durabilidad del recinto y valor de reventa para DJs de eventos.",
    ["Alto Professional TS412", "Electro-Voice ZLX-12P-G2"]
  ),
  // 18 INFO in Cluster 5
  info("altavoces-monitores-pa", "como-calcular-vatios-rms-spl-segun-aforo-evento-dj", "calcular vatios rms altavoces aforo dj", "Cómo Calcular los Vatios RMS y dB SPL Necesarios Según el Aforo del Evento", "Fórmula práctica por número de asistentes (30, 80, 150 y 300 personas), diferencia entre interior cerrado y jardín al aire libre y cuándo añadir subwoofer.", ["Electro-Voice ZLX-12P-G2", "Alto Professional TS412"], { day1: true }),
  info("altavoces-monitores-pa", "diferencia-vatios-rms-programa-y-pico-altavoces", "vatios rms vs pico altavoces dj", "Vatios RMS vs Vatios Pico en Altavoces DJ: Cómo Detectar Cifras Infladas", "Aprende a leer la sensibilidad y el dB SPL máximo real en la ficha técnica para que nunca te engañen con altavoces 'de 2000 W' que distorsionan.", ["Mackie Thump215", "QSC K12.2"], { day1: true }),
  info("altavoces-monitores-pa", "monitores-estudio-vs-altavoces-hifi-vs-pa-para-dj", "monitores estudio vs hifi vs pa dj", "Monitores de Estudio vs Altavoces Hi-Fi vs PA: Cuál Usar para Pinchar", "Por qué un altavoz Bluetooth doméstico añade retardo (latencia) que arruina el beatmatching y cuándo pasar de monitores de 5\" a PA de 12\".", ["Pioneer DJ DM-50D", "Alto Professional TS412"], { day1: true }),
  info("altavoces-monitores-pa", "como-colocar-monitores-dj-triangulo-equilatero-altura", "colocar monitores dj altura triangulo", "Altura, Ángulo y Triángulo Equilátero para Colocar tus Monitores DJ", "Posiciona tus tweeters a la altura del oído y sepáralos de la pared trasera para lograr imagen estéreo real sin retumbe de graves.", ["IsoAcoustics ISO-155", "KRK Rokit 5 G4"]),
  info("altavoces-monitores-pa", "como-aislar-graves-vibraciones-practicar-dj-piso", "aislar graves practicar dj piso vecinos", "Cómo Reducir Vibraciones y Graves al Practicar DJ en un Piso sin Molestar", "Desacoplamiento físico con pads aislantes, control de frecuencias por debajo de 80 Hz y técnicas de práctica nocturna híbrida con auriculares.", ["IsoAcoustics ISO-155", "Sennheiser HD 25"]),
  info("altavoces-monitores-pa", "altavoces-pa-10-vs-12-vs-15-pulgadas-para-dj", "altavoces pa 10 vs 12 vs 15 pulgadas", "Altavoces PA de 10\", 12\" o 15\" para DJ Móvil: Guía de Elección", "Equilibrio entre pegada en graves sin subwoofer (15\"), versatilidad y peso manejable (12\") y claridad vocal con subwoofer dedicado (10\"–12\").", ["JBL EON715", "Electro-Voice ZLX-12P-G2"]),
  info("altavoces-monitores-pa", "por-que-no-pinchar-con-altavoces-bluetooth-latencia", "latencia altavoces bluetooth dj", "Por Qué No Debes Pinchar por Bluetooth: El Problema de la Latencia de Audio", "Explicación del retraso de 100–250 ms en códecs Bluetooth que descuadra lo que oyes en auriculares frente a la sala, y cómo solucionarlo usando entrada Aux/RCA.", ["Pioneer DJ DM-40D"]),
  info("altavoces-monitores-pa", "como-ajustar-crossover-entre-subwoofer-y-tops-pa", "ajustar crossover subwoofer tops pa", "Cómo Ajustar la Frecuencia de Crossover (80–120 Hz) entre Subwoofer y Tops", "Descarga a tus tops de 12\" de reproducir subgraves para ganar hasta +6 dB de claridad y evitar cancelaciones de fase en la pista.", ["Alto Professional TS15S", "Alto Professional TS412"]),
  info("altavoces-monitores-pa", "altavoces-activos-vs-pasivos-cual-conviene-dj-movil", "altavoces activos vs pasivos dj", "Altavoces Activos (Autoamplificados) vs Pasivos para DJ Móvil", "Por qué el 95% de los DJs de eventos actuales eligen PA activos con bi-amplificación y limitadores DSP integrados frente a etapas externas.", ["Mackie Thump215", "QSC K12.2"]),
  info("altavoces-monitores-pa", "como-colocar-altavoces-pa-en-bodas-y-salones", "colocar altavoces pa bodas salones", "Dónde Colocar los Altavoces PA en Salones de Boda y Terrazas", "Altura sobre cabezas, inclinación hacia la pista y alejamiento de paredes de cristal para evitar rebotes metálicos y quejas en mesas cercanas.", ["Gravity SP 5211 tripodes PA"]),
  info("altavoces-monitores-pa", "como-evitar-que-se-quemen-los-tweeters-de-tus-altavoces", "evitar quemar tweeters altavoces dj", "Por Qué Se Queman los Tweeters de tus Altavoces y Cómo Prevenirlo", "El clipping (onda cuadrada) daña los agudos más rápido que la potencia pura: aprende a vigilar el LED Clip/Limit y el orden de encendido.", ["Electro-Voice ZLX-12P-G2"]),
  info("altavoces-monitores-pa", "como-usar-un-solo-subwoofer-vs-dos-subwoofers-acoplamiento", "uno vs dos subwoofers dj acoplamiento", "Un Subwoofer Central vs Dos Subwoofers Separados: Regla de Acoplamiento", "Evita los callejones de silencio (power alley) juntando dos subwoofers en el centro frente a separarlos en esquinas opuestas.", ["JBL EON718S"]),
  info("altavoces-monitores-pa", "ajustar-dsp-y-ecualizacion-trasera-monitores-krk-yamaha", "ajustar dsp monitores estudio pared", "Cómo Ajustar los Filtros Traseros (Room Control / High Trim) en tus Monitores", "Compensa el exceso de graves (+3 a +6 dB) cuando colocas tus KRK, Yamaha o Adam pegados a una pared o esquina de tu habitación.", ["KRK Rokit 5 G4", "Yamaha HS5"]),
  info("altavoces-monitores-pa", "sistemas-columna-array-vs-altavoces-pa-tradicionales-dj", "sistema columna array vs altavoz pa dj", "Sistemas de Columna (Array Portátil) vs Altavoces PA Tradicionales en Trípode", "Dispersión horizontal de 120°, estética elegante para bodas y límites de presión sonora frente a dos cajas de 12\" o 15\".", ["JBL IRX One", "Electro-Voice ZLX-12P-G2"]),
  info("altavoces-monitores-pa", "como-enlazar-dos-altavoces-pa-en-cadena-link-out", "enlazar altavoces pa link out xlr", "Cómo Enlazar Altavoces PA en Cadena (Link Out / Thru) Correctamente", "Cuándo usar salida estéreo L/R directa desde la cabina y cuándo encadenar un tercer altavoz de refuerzo por Thru XLR.", ["Cordial cables XLR", "Alto Professional TS412"]),
  info("altavoces-monitores-pa", "como-hacer-prueba-de-sonido-soundcheck-dj-antes-evento", "prueba sonido soundcheck dj evento", "Protocolo de Prueba de Sonido (Soundcheck) en 10 Minutos Antes del Evento", "Pistas de referencia, comprobación de fase estéreo, nivel del micrófono de animación y lectura de picos antes de que entren los invitados.", ["Shure SM58", "Electro-Voice ZLX-12P-G2"]),
  info("altavoces-monitores-pa", "que-son-los-soportes-desacopladores-y-si-mejoran-graves", "soportes desacopladores monitores funcionan", "Soportes Desacopladores para Monitores: ¿Realmente Mejoran los Graves?", "Física simple de la transmisión de resonancias a mesas huecas y por qué unas espumas de alta densidad cambian la claridad de tus mezclas.", ["IsoAcoustics ISO-155"]),
  info("altavoces-monitores-pa", "cuidados-y-fundas-para-transportar-altavoces-pa-coche", "fundas transporte altavoces pa dj", "Cómo Transportar Altavoces PA sin Golpear Conos ni Paneles Traseros", "Fundas acolchadas oficiales, sujeción en maletero y protección frente a lluvia ligera o condensación en eventos nocturnos.", ["Electro-Voice ZLX-12P-G2"]),

  // =========================================================================
  // CLUSTER 6: auriculares-monitoreo-dj (15 TX + 12 INFO = 27 | 2 images)
  // Subtypes: 1 top-ranking, 8 single-product, 3 product-type, 1 brand, 2 vs-comparison
  // =========================================================================
  tx(
    "auriculares-monitoreo-dj",
    "top-ranking",
    "mejores-auriculares-dj-cerrados",
    "mejores auriculares dj cerrados",
    "Mejores Auriculares DJ Cerrados Calidad-Precio: Ranking Real",
    "Comparamos los mejores auriculares para pinchar en Amazon por aislamiento, SPL y durabilidad: Sennheiser HD 25, Pioneer HDJ-X7 y CUE1, ATH-M50x y AIAIAI TMA-2 DJ.",
    ["Sennheiser HD 25", "Pioneer DJ HDJ-X7", "Audio-Technica ATH-M50x", "Pioneer DJ HDJ-CUE1", "AIAIAI TMA-2 DJ"],
    {
      visualBrief:
        "Professional matte black on-ear closed-back DJ headphones with coiled cable resting diagonally on a warm sandstone studio table next to a brushed metal mixer corner",
    }
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "sennheiser-hd-25-analisis",
    "sennheiser hd 25 analisis",
    "Sennheiser HD 25: Análisis del Estándar Absoluto de Cabina",
    "Evaluamos los Sennheiser HD 25 (120 dB SPL, 140 g, 70 Ω): por qué llevan más de 30 años en todas las cabinas, diferencias entre estándar, Plus y Light, y repuestos.",
    ["Sennheiser HD 25", "Sennheiser HD 25 Plus", "AIAIAI TMA-2 DJ"],
    {
      visualBrief:
        "Iconic split-headband lightweight DJ headphones photographed at 85mm shallow depth of field on a matte black audio surface with soft amber rim light",
    }
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "pioneer-hdj-cue1-analisis",
    "pioneer hdj cue1 analisis",
    "Pioneer DJ HDJ-CUE1 (y CUE1BT): Análisis para Principiantes",
    "Prueba de los Pioneer HDJ-CUE1: graves remarcados para clavar bombos, bisagra giratoria, cable rizado desmontable y comparativa contra modelos bajo 80 €/$",
    ["Pioneer DJ HDJ-CUE1", "Pioneer DJ HDJ-CUE1BT", "Audio-Technica ATH-M20x"],
    { day1: true }
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "pioneer-hdj-x5-analisis",
    "pioneer hdj x5 analisis",
    "Pioneer DJ HDJ-X5: Análisis de los Over-Ear Resistentes",
    "Analizamos los Pioneer HDJ-X5 con certificación militar MIL-STD-810G, drivers de 40 mm sin distorsión a alto volumen y comodidad en sesiones largas.",
    ["Pioneer DJ HDJ-X5", "Pioneer DJ HDJ-X7", "Audio-Technica ATH-M40x"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "pioneer-hdj-x7-analisis",
    "pioneer hdj x7 analisis",
    "Pioneer DJ HDJ-X7: Análisis de los Profesionales de 50 mm",
    "Revisión completa de los Pioneer HDJ-X7: drivers de 50 mm con separación L/R por cable de 4 núcleos, estuche incluido y aislamiento en cabinas ruidosas.",
    ["Pioneer DJ HDJ-X7", "Sennheiser HD 25", "Technics EAH-DJ1200"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "audio-technica-ath-m50x-para-dj-analisis",
    "audio technica ath m50x para dj",
    "Audio-Technica ATH-M50x para DJ y Estudio: Análisis Completo",
    "¿Son los ATH-M50x los mejores auriculares híbridos para pinchar y producir? Evaluamos sus 3 cables desmontables, bisagras 90°, graves profundos y presión craneal.",
    ["Audio-Technica ATH-M50x", "Sennheiser HD 25", "Audio-Technica ATH-M40x"],
    { day1: true }
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "aiaiai-tma-2-dj-analisis",
    "aiaiai tma 2 dj analisis",
    "AIAIAI TMA-2 DJ: Análisis de los Auriculares Modulares",
    "Analizamos los AIAIAI TMA-2 DJ de diseño escandinavo 100% modular: diafragma de titanio S02, graves demoledores en cabina y actualización a inalámbrico W+ Link.",
    ["AIAIAI TMA-2 DJ", "Sennheiser HD 25", "Technics EAH-DJ1200"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "technics-eah-dj1200-analisis",
    "technics eah dj1200 analisis",
    "Technics EAH-DJ1200: Análisis de la Leyenda Renovada para DJ",
    "Prueba de los Technics EAH-DJ1200 con mecanismo de giro bloqueable de 270°, entrada de hasta 2500 mW y cable con bloqueo seguro para uso intensivo.",
    ["Technics EAH-DJ1200", "Sennheiser HD 25", "Pioneer DJ HDJ-X7"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "single-product",
    "oneodio-pro-10-pro-50-para-dj-analisis",
    "oneodio pro 10 pro 50 dj analisis",
    "OneOdio Pro-10 y Pro-50 para DJ: Análisis del Superventas Económico",
    "Evaluación honesta del superventas de Amazon bajo 45 €/$: doble entrada Jack 6.35 mm y 3.5 mm sin adaptador, comodidad real y límites en cabinas de alto volumen.",
    ["OneOdio Pro-10", "OneOdio Pro-50", "Pioneer DJ HDJ-CUE1"]
  ),
  // 3 product-type
  tx(
    "auriculares-monitoreo-dj",
    "product-type",
    "auriculares-dj-baratos-menos-70-euros",
    "auriculares dj baratos menos de 70 euros",
    "Mejores Auriculares DJ Económicos por Menos de 70 €/$",
    "Selección verificada para empezar sin renunciar al aislamiento: Pioneer HDJ-CUE1, Audio-Technica ATH-M20x, Sony MDR-7506 en oferta y OneOdio Pro-50.",
    ["Pioneer DJ HDJ-CUE1", "Audio-Technica ATH-M20x", "OneOdio Pro-50", "Audio-Technica ATH-PRO5X"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "product-type",
    "auriculares-dj-on-ear-vs-over-ear-cuales-elegir",
    "auriculares dj on ear vs over ear",
    "Auriculares DJ On-Ear (Supraaurales) vs Over-Ear: Mejores Modelos",
    "Comparamos ligereza y escucha a un oído (Sennheiser HD 25, Pioneer HDJ-CX) frente al aislamiento envolvente (ATH-M50x, Pioneer HDJ-X7).",
    ["Sennheiser HD 25", "Pioneer DJ HDJ-CX", "Audio-Technica ATH-M50x", "Pioneer DJ HDJ-X7"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "product-type",
    "almohadillas-y-cables-repuesto-sennheiser-hd25-ath-m50x",
    "almohadillas cables repuesto sennheiser hd 25",
    "Mejores Almohadillas y Cables de Repuesto para HD 25 y ATH-M50x",
    "Renueva tus auriculares DJ como el primer día: almohadillas de terciopelo (velour) vs polipiel, cables rizados de acero/cobre y fundas rígidas de transporte.",
    ["Almohadillas Sennheiser HD 25 velour", "Cable rizado Sennheiser HD 25", "Almohadillas Wicked Cushions ATH-M50x"]
  ),
  // 1 brand
  tx(
    "auriculares-monitoreo-dj",
    "brand",
    "auriculares-pioneer-dj-serie-hdj-comparativa",
    "auriculares pioneer dj serie hdj",
    "Auriculares Pioneer DJ Serie HDJ: CUE1, CX, X5, X7, X10 y F10",
    "Tabla completa comparando toda la gama actual de Pioneer DJ / AlphaTheta por peso, driver, resistencia y tipo de cabina.",
    ["Pioneer DJ HDJ-CUE1", "Pioneer DJ HDJ-CX", "Pioneer DJ HDJ-X5", "Pioneer DJ HDJ-X7", "AlphaTheta HDJ-F10"]
  ),
  // 2 vs-comparison
  tx(
    "auriculares-monitoreo-dj",
    "vs-comparison",
    "sennheiser-hd-25-vs-audio-technica-ath-m50x",
    "sennheiser hd 25 vs audio technica ath m50x",
    "Sennheiser HD 25 vs Audio-Technica ATH-M50x: ¿Cuál Elegir para DJ?",
    "El duelo más buscado en auriculares de cabina: peso pluma, pegada y reparabilidad del HD 25 frente a la comodidad envolvente y versatilidad de estudio del ATH-M50x.",
    ["Sennheiser HD 25", "Audio-Technica ATH-M50x"]
  ),
  tx(
    "auriculares-monitoreo-dj",
    "vs-comparison",
    "sennheiser-hd-25-vs-aiaiai-tma-2-dj",
    "sennheiser hd 25 vs aiaiai tma 2 dj",
    "Sennheiser HD 25 vs AIAIAI TMA-2 DJ: Clásico vs Modular",
    "Comparamos aislamiento pasivo, curva de graves, durabilidad de diadema, recambios y comodidad tras 4 horas pinchando en directo.",
    ["Sennheiser HD 25", "AIAIAI TMA-2 DJ"]
  ),
  // 12 INFO in Cluster 6
  info("auriculares-monitoreo-dj", "como-usar-preescucha-cue-master-auriculares-dj", "como usar preescucha cue master dj", "Cómo Usar la Preescucha (CUE / Master Mix) en Auriculares DJ Correctamente", "Domina el potenciómetro Cue/Master, el volumen de cabina y la técnica de un solo oído para cuadrar tus mezclas con precisión incluso con ruido exterior.", ["Sennheiser HD 25", "Pioneer DJ HDJ-CUE1"], { day1: true }),
  info("auriculares-monitoreo-dj", "que-es-split-cue-en-mezcladoras-dj-cuando-usarlo", "que es split cue mezcladora dj", "Qué Es el Modo Split Cue y Cómo Te Salva en Cabinas sin Monitores", "Escucha el canal entrante en el oído izquierdo y el Master en el derecho para mezclar íntegramente con auriculares en casa o fiestas complicadas.", ["Sennheiser HD 25"], { day1: true }),
  info("auriculares-monitoreo-dj", "por-que-no-se-escucha-preescucha-en-auriculares-rekordbox-serato", "no se escucha preescucha auriculares rekordbox", "No Se Escucha la Preescucha en Auriculares (Rekordbox / Serato): Solución", "Revisa el ruteo de salida Master vs Headphones en preferencias de audio, el botón CUE encendido y el potenciómetro Mix girado al centro.", ["Pioneer DJ DDJ-FLX4", "Pioneer DJ HDJ-CUE1"], { day1: true }),
  info("auriculares-monitoreo-dj", "impedancia-ohmios-y-sensibilidad-db-en-auriculares-dj", "impedancia ohmios auriculares dj", "Impedancia (Ohmios) y Sensibilidad (dB SPL) en Auriculares DJ Explicadas", "Por qué unos auriculares de 250 Ω suenan flojos en una controladora USB de 5V y por qué el rango óptimo DJ está entre 32 y 70 Ω.", ["Sennheiser HD 25", "Audio-Technica ATH-M50x"]),
  info("auriculares-monitoreo-dj", "salud-auditiva-para-djs-tapones-atenuadores-db", "salud auditiva dj tapones oidos", "Salud Auditiva para DJs: Niveles de dB en Cabina y Tapones con Filtro Plano", "Protege tus oídos del tinnitus y la fatiga auditiva en sesiones de 4 horas usando tapones de atenuación lineal (-15 dB) bajo los auriculares.", ["Alpine MusicSafe Pro tapones"]),
  info("auriculares-monitoreo-dj", "auriculares-in-ear-iem-para-dj-ventajas-y-adaptacion", "auriculares in ear iem para dj", "Pinchar con Auriculares In-Ear (IEM): Ventajas, Aislamiento y Adaptación", "Cómo los monitores intraurales reducen hasta 26 dB el ruido de sala, por qué cada vez más DJs los eligen y cómo acostumbrarte a mezclar con Split Cue.", ["Shure SE215 in-ear"]),
  info("auriculares-monitoreo-dj", "diferencia-auriculares-abiertos-vs-cerrados-para-dj", "auriculares abiertos vs cerrados dj", "Auriculares Cerrados vs Abiertos: Por Qué un DJ Siempre Necesita Cerrados", "Comprende la fuga de sonido y la falta de aislamiento en auriculares abiertos de mezcla de estudio frente a la necesidad de estanqueidad en cabina.", ["Audio-Technica ATH-M50x", "Sennheiser HD 25"]),
  info("auriculares-monitoreo-dj", "como-reparar-cable-o-cambiar-almohadillas-sennheiser-hd25", "cambiar cable almohadillas sennheiser hd 25", "Cómo Cambiar Cable, Almohadillas y Cápsulas en Sennheiser HD 25", "Guía de desmontaje en 5 minutos sin soldaduras: colores rojo/negro de pines y diferencia acústica entre espuma velour y polipiel.", ["Sennheiser HD 25", "Almohadillas Sennheiser HD 25"]),
  info("auriculares-monitoreo-dj", "cable-rizado-vs-cable-recto-en-auriculares-dj", "cable rizado vs recto auriculares dj", "Cable Rizado vs Cable Recto en Cabina DJ: Ergonomía y Tirones", "Cuándo evita enredos y tropiezos un cable espiral en cabinas estrechas y cuándo prefieres un cable recto ligero de 1.5 m.", ["Pioneer DJ HDJ-X7"]),
  info("auriculares-monitoreo-dj", "adaptador-jack-6-35-mm-roscado-vs-presion-dj", "adaptador jack 6.35 mm roscado dj", "Adaptador Jack 3.5 mm a 6.35 mm Roscado vs a Presión: Evita Cortes en Directo", "Por qué un adaptador barato provoca pérdida de un canal estéreo y por qué llevar dos adaptadores dorados de repuesto en tu funda.", ["Sennheiser HD 25"]),
  info("auriculares-monitoreo-dj", "como-pinchar-en-casa-de-noche-solo-con-auriculares", "pinchar en casa solo con auriculares", "Cómo Practicar DJ de Noche Solo con Auriculares sin Perder Referencia", "Configura la mezcla CUE/Master al 50%, controla la fatiga de volumen y aprovecha las formas de onda y vúmetros para ensayar a cualquier hora.", ["Audio-Technica ATH-M50x"]),
  info("auriculares-monitoreo-dj", "auriculares-inalambricos-baja-latencia-para-dj-funcionan", "auriculares inalambricos baja latencia dj", "Auriculares Inalámbricos Ultra-Baja Latencia para DJ (SonicLink / W+ Link)", "Diferencia técnica entre Bluetooth tradicional (inviable para pinchar) y radiofrecuencia propietaria sub-10 ms de AlphaTheta HDJ-F10 y AIAIAI.", ["AlphaTheta HDJ-F10", "AIAIAI TMA-2 DJ"]),

  // =========================================================================
  // CLUSTER 7: iluminacion-efectos-eventos (13 TX + 13 INFO = 26 | 1 image)
  // Subtypes: 1 top-ranking, 5 single-product, 5 product-type, 1 brand, 1 vs-comparison
  // =========================================================================
  tx(
    "iluminacion-efectos-eventos",
    "top-ranking",
    "mejores-luces-iluminacion-led-dj-fiestas",
    "mejores luces iluminacion led dj fiestas",
    "Mejores Luces e Iluminación LED para DJ, Bodas y Fiestas",
    "Ranking real de iluminación DJ en Amazon: Chauvet DJ GigBAR Move + ILS, GigBAR 2, cabezas móviles Betopper, focos PAR RGBW y máquinas de humo seguras.",
    ["Chauvet DJ GigBAR Move + ILS", "Chauvet DJ GigBAR 2", "Betopper Cabeza Móvil LED", "Betopper Focos PAR LED RGBW", "Chauvet DJ Hurricane 700"],
    {
      visualBrief:
        "Compact professional DJ LED lighting bar and moving head fixtures projecting crisp cobalt blue and warm amber beams across a refined evening event lounge",
    }
  ),
  tx(
    "iluminacion-efectos-eventos",
    "single-product",
    "chauvet-dj-gigbar-move-ils-analisis",
    "chauvet dj gigbar move ils analisis",
    "Chauvet DJ GigBAR Move + ILS: Análisis del Kit 5 en 1 para DJ",
    "Evaluación completa de la Chauvet DJ GigBAR Move + ILS: 2 cabezas móviles, 2 derbys, 2 wash, láser, estrobo, trípode, pedal inalámbrico y ecosistema ILS.",
    ["Chauvet DJ GigBAR Move + ILS", "Chauvet DJ GigBAR 2", "Chauvet DJ Swarm 5 FX"],
    { day1: true }
  ),
  tx(
    "iluminacion-efectos-eventos",
    "single-product",
    "chauvet-dj-gigbar-2-analisis",
    "chauvet dj gigbar 2 analisis",
    "Chauvet DJ GigBAR 2: Análisis de la Barra Todo en Uno Clásica",
    "Revisamos la Chauvet DJ GigBAR 2: montaje en 5 minutos, control DMX y pedalera, alcance en salones de hasta 120 personas y comparativa frente a la versión Move.",
    ["Chauvet DJ GigBAR 2", "Chauvet DJ GigBAR Move + ILS"]
  ),
  tx(
    "iluminacion-efectos-eventos",
    "single-product",
    "betopper-cabeza-movil-led-dj-analisis",
    "betopper cabeza movil led dj analisis",
    "Betopper Cabezas Móviles LED (Spot y Wash): Análisis Calidad-Precio",
    "Analizamos las cabezas móviles Betopper superventas en Amazon (7x8W RGBW y 60W Spot): velocidad de pan/tilt, ruido de ventilador, canales DMX y durabilidad.",
    ["Betopper Cabeza Móvil 7x8W RGBW", "Betopper LM70S", "Chauvet DJ Intimidator Spot 110"],
    { day1: true }
  ),
  tx(
    "iluminacion-efectos-eventos",
    "single-product",
    "chauvet-dj-hurricane-700-1000-analisis",
    "chauvet dj hurricane 700 1000 analisis",
    "Chauvet DJ Hurricane 700 y 1000: Análisis de Máquinas de Humo",
    "Prueba de las máquinas de humo Chauvet DJ Hurricane: tiempo de calentamiento, caudal en pies cúbicos por minuto, mando inalámbrico y líquido base agua.",
    ["Chauvet DJ Hurricane 700", "Chauvet DJ Hurricane 1000", "BeamZ S700"]
  ),
  tx(
    "iluminacion-efectos-eventos",
    "single-product",
    "soundswitch-control-one-micro-dmx-analisis",
    "soundswitch control one micro dmx analisis",
    "SoundSwitch Control One y Micro DMX: Sincroniza Luces con tu Música",
    "Analizamos cómo automatizar shows DMX al compás de Engine DJ, Serato y VirtualDJ con SoundSwitch Control One y la interfaz USB Micro DMX.",
    ["SoundSwitch Control One", "SoundSwitch Micro DMX Interface", "Denon DJ SC LIVE 4"]
  ),
  // 5 product-type
  tx(
    "iluminacion-efectos-eventos",
    "product-type",
    "mejores-cabezas-moviles-led-compactas-dj",
    "cabezas moviles led compactas dj",
    "Mejores Cabezas Móviles LED Compactas (Beam, Spot y Wash) para DJ",
    "Comparamos cabezas móviles ligeras en Amazon para transportar en coche: Chauvet Intimidator Spot 110/160, Betopper 60W Spot y U'King Spider LED.",
    ["Chauvet DJ Intimidator Spot 110", "Betopper Cabeza Móvil 60W", "U'King Cabeza Móvil LED"]
  ),
  tx(
    "iluminacion-efectos-eventos",
    "product-type",
    "mejores-focos-par-led-rgbw-uplighting-eventos",
    "focos par led rgbw uplighting dj",
    "Mejores Focos PAR LED RGBW para Bañar Paredes (Uplighting) y Cabina",
    "Transforma cualquier salón de bodas o tu fondo de streaming: comparamos Chauvet DJ SlimPAR 56/Pro, Betopper 54x3W RGBW y focos con batería inalámbrica.",
    ["Chauvet DJ SlimPAR 56", "Betopper Focos PAR LED 54x3W", "ADJ Mega Hex Par"],
    { day1: true }
  ),
  tx(
    "iluminacion-efectos-eventos",
    "product-type",
    "mejores-maquinas-de-humo-y-liquidos-para-dj",
    "maquinas de humo para dj fiestas",
    "Mejores Máquinas de Humo, Haze y Líquidos Base Agua para DJ",
    "Haz visibles los haces de luz sin ahogar la sala ni disparar alarmas innecesariamente: Chauvet Hurricane 700/1000, BeamZ S500/S700 y líquidos de dispersión rápida.",
    ["Chauvet DJ Hurricane 700", "BeamZ S700 LED", "Chauvet DJ FJU líquido humo"]
  ),
  tx(
    "iluminacion-efectos-eventos",
    "product-type",
    "mejores-controladores-e-interfaces-dmx-para-dj",
    "controladores interfaces dmx para dj",
    "Mejores Controladores e Interfaces DMX USB para Sincronizar Luces DJ",
    "Desde mesas DMX 192 clásicas hasta interfaces USB-DMX y SoundSwitch compatibles con Pioneer DDJ-FLX10 y Rekordbox Lighting.",
    ["SoundSwitch Micro DMX Interface", "Controlador DMX 192 canales", "Pioneer DJ RB-DMX1"]
  ),
  tx(
    "iluminacion-efectos-eventos",
    "product-type",
    "luces-led-ambientacion-cabina-dj-casa-streaming",
    "luces led cabina dj casa streaming",
    "Mejores Luces LED para Iluminar tu Cabina DJ en Casa y Directos",
    "Escenografía limpia para Twitch, YouTube y TikTok sin deslumbrar la cámara: tiras RGBIC Govee, tubos LED Neewer/Aputure y focos clave bicolor.",
    ["Govee barras LED RGBIC", "Neewer tubo LED RGB", "Betopper PAR LED compacto"]
  ),
  // 1 brand
  tx(
    "iluminacion-efectos-eventos",
    "brand",
    "iluminacion-chauvet-dj-comparativa-amazon",
    "iluminacion chauvet dj amazon",
    "Iluminación Chauvet DJ en Amazon: GigBAR, SlimPAR, Intimidator y Swarm",
    "Guía del catálogo de Chauvet DJ para armar un sistema coordinado con tecnología ILS sin programar escenas complejas.",
    ["Chauvet DJ GigBAR Move + ILS", "Chauvet DJ SlimPAR 56", "Chauvet DJ Intimidator Spot 110", "Chauvet DJ Swarm 5 FX"]
  ),
  // 1 vs-comparison
  tx(
    "iluminacion-efectos-eventos",
    "vs-comparison",
    "maquina-de-humo-fog-vs-maquina-haze-neblina-dj",
    "maquina de humo vs maquina haze dj",
    "Máquina de Humo (Fog) vs Máquina Haze (Neblina) para DJ: Diferencias",
    "Comparamos densidad visual, tiempo en suspensión, riesgo con detectores ópticos de incendios y cuándo compensa dar el salto a un hazer.",
    ["Chauvet DJ Hurricane 700", "Chauvet DJ Hurricane Haze 1DX"]
  ),
  // 13 INFO in Cluster 7
  info("iluminacion-efectos-eventos", "como-funciona-protocolo-dmx512-para-dj-guia-basica", "protocolo dmx512 para dj guia", "Cómo Funciona el Protocolo DMX512 para DJ: Canales, Direcciones y Cadena", "Aprende en lenguaje claro qué son los 512 canales de un universo DMX, cómo asignar direcciones sin solapar focos y por qué usar cable de 110 ohmios.", ["Controlador DMX 192 canales", "SoundSwitch Micro DMX"], { day1: true }),
  info("iluminacion-efectos-eventos", "donde-colocar-luces-dj-en-fiestas-y-bodas-pequenas", "donde colocar luces dj fiestas bodas", "Dónde Colocar las Luces DJ en Fiestas y Bodas para Multiplicar el Impacto", "Ubicación de uplighting en paredes, altura segura de barras T-Bar y cómo evitar deslumbrar al fotógrafo o a las mesas durante la cena.", ["Chauvet DJ GigBAR Move + ILS", "Betopper Focos PAR LED"], { day1: true }),
  info("iluminacion-efectos-eventos", "como-sincronizar-luces-con-rekordbox-lighting-y-ddj-flx10", "sincronizar luces rekordbox lighting dmx", "Cómo Sincronizar Luces DMX con Rekordbox Lighting y la DDJ-FLX10", "Configura frases automáticas (Intro, Verse, Chorus, Drop) para que tus focos cambien de color y patrón exactamente al compás de tus pistas.", ["Pioneer DJ DDJ-FLX10", "Pioneer DJ RB-DMX1"], { day1: true }),
  info("iluminacion-efectos-eventos", "diferencia-cabeza-movil-spot-beam-y-wash-dj", "cabeza movil spot vs beam vs wash", "Cabeza Móvil Spot vs Beam vs Wash: Qué Tipo Elegir para tus Eventos", "Ángulo de apertura del haz, gobos proyectados, prisma rotativo y baño suave de color para combinar efectos sin gastar dos veces.", ["Betopper Cabeza Móvil 60W", "Chauvet DJ Intimidator Spot 110"]),
  info("iluminacion-efectos-eventos", "cable-dmx-vs-cable-microfono-xlr-diferencia", "cable dmx vs cable xlr microfono", "Cable DMX (110 Ω) vs Cable de Micrófono XLR: Por Qué Parpadean tus Luces", "Impedancia real, terminador DMX de 120 ohmios al final de la cadena y cómo eliminar parpadeos aleatorios en tiradas largas.", ["Cable DMX 3 pines 110 ohmios"]),
  info("iluminacion-efectos-eventos", "como-usar-modo-master-slave-en-focos-led-dj", "modo master slave luces led dj", "Cómo Conectar Focos LED en Modo Master/Slave sin Mesa DMX", "Sincroniza 2 o 4 cabezas móviles o focos PAR con un solo cable DMX para que actúen en espejo coordinado en menos de dos minutos.", ["Betopper Focos PAR LED 54x3W"]),
  info("iluminacion-efectos-eventos", "cuanta-potencia-electrica-consume-cabina-dj-luces-pa", "consumo electrico amperios cabina dj", "Cuánto Consume en Vatios y Amperios una Cabina DJ con PA e Iluminación", "Cálculo simple para no hacer saltar el interruptor térmico del salón al enchufar altavoces PA, luces LED y una máquina de humo de 700–1000 W.", ["Chauvet DJ Hurricane 700", "Brennenstuhl regleta proteccion"]),
  info("iluminacion-efectos-eventos", "maquina-humo-y-detectores-incendios-como-actuar", "maquina humo detectores incendios eventos", "Máquinas de Humo y Detectores de Incendios en Salones: Cómo Evitar Sustos", "Diferencia entre sensores térmicos y ópticos, por qué preguntar siempre al responsable del recinto y alternativas cuando no se permite humo.", ["Chauvet DJ Hurricane 700"]),
  info("iluminacion-efectos-eventos", "seguridad-laser-en-fiestas-dj-como-apuntar-sin-riesgo", "seguridad laser fiestas dj ojos", "Seguridad con Láseres DJ en Fiestas: Altura Mínima y Protección Ocular", "Por qué jamás apuntar haces láser directamente a ojos ni sensores de cámaras y cómo colocar tu GigBAR o láser por encima de 2.7 metros.", ["Chauvet DJ GigBAR Move + ILS"]),
  info("iluminacion-efectos-eventos", "como-iluminar-cabina-dj-para-grabar-reels-y-tiktok", "iluminar cabina dj grabar reels tiktok", "Cómo Iluminar tu Cabina DJ en Casa para Grabar Reels, YouTube y TikTok", "Esquema sencillo de luz principal suave + contraluz de color detrás del DJ para que se vean tus manos en los jogs sin ruido digital en la cámara.", ["Govee barras LED RGBIC"]),
  info("iluminacion-efectos-eventos", "que-es-el-ecosistema-ils-de-chauvet-dj", "que es ils chauvet dj", "Qué Es la Tecnología ILS de Chauvet DJ y Cómo Coordina tu Show sin DMX", "Sincronización instantánea por cable o USB inalámbrico D-Fi entre barras GigBAR, focos PAR y cabezas móviles sin horas de programación.", ["Chauvet DJ GigBAR Move + ILS"]),
  info("iluminacion-efectos-eventos", "como-limpiar-y-mantener-maquina-de-humo-para-que-no-se-obstruya", "limpiar mantener maquina de humo dj", "Cómo Limpiar tu Máquina de Humo DJ para Evitar Obstrucciones del Calentador", "Lavado periódico con solución limpiadora adecuada, purga antes de guardarla y por qué jamás mezclar aceites o líquidos caseros.", ["Chauvet DJ Hurricane 700"]),
  info("iluminacion-efectos-eventos", "truss-totem-vs-tripode-t-bar-para-luces-dj", "totem truss vs tripode t bar luces dj", "Tótems Truss con Funda Lycra vs Trípode T-Bar: Estabilidad y Estética", "Comparativa de peso, tiempo de montaje, estética en eventos corporativos y capacidad de carga segura para cabezas móviles.", ["Chauvet DJ GigBAR 2", "Vonyx DB3 cabina DJ"]),

  // =========================================================================
  // CLUSTER 8: cabina-streaming-software (14 TX + 22 INFO = 36 | 2 images)
  // Subtypes: 2 top-ranking, 4 single-product, 6 product-type, 1 brand, 1 vs-comparison
  // =========================================================================
  tx(
    "cabina-streaming-software",
    "top-ranking",
    "mejores-mesas-cabinas-portatiles-dj",
    "mejores mesas cabinas portatiles dj",
    "Mejores Mesas y Cabinas Portátiles DJ para Casa y Eventos",
    "Ranking de mesas ergonómicas y cabinas plegables con fachada en Amazon: Vonyx DB3 Pro, Gravity FT 01, Gorilla DBS y mesas de estudio para pinchar sin dolor de espalda.",
    ["Vonyx DB3 Pro cabina DJ", "Gravity FT 01 mesa DJ", "Vonyx DB4 Pro", "Gravity LTS 01 B soporte laptop"],
    {
      visualBrief:
        "Clean folding portable DJ booth table with minimalist matte black frame, elevated laptop stand, and neatly routed audio cables inside a bright contemporary studio",
    }
  ),
  tx(
    "cabina-streaming-software",
    "top-ranking",
    "mejores-accesorios-imprescindibles-cabina-dj",
    "mejores accesorios imprescindibles cabina dj",
    "Mejores Accesorios Imprescindibles para Completar tu Cabina DJ",
    "La lista práctica de accesorios que evitan problemas en casa y bolos: Decksaver, maleta UDG Creator, soporte Gravity, SanDisk Extreme Pro, Tascam DR-05X y regleta Brennenstuhl.",
    ["Decksaver cubierta policarbonato", "UDG Creator Controller Hardcase", "Gravity LTS 01 B", "SanDisk Extreme Pro USB 3.2", "Tascam DR-05X"]
  ),
  tx(
    "cabina-streaming-software",
    "single-product",
    "sandisk-extreme-pro-usb-para-rekordbox-cdj-analisis",
    "sandisk extreme pro usb rekordbox cdj",
    "SanDisk Extreme Pro USB 3.2 para DJ: Análisis de Velocidad en CDJ",
    "Por qué el SanDisk Extreme Pro SSD USB es el pendrive favorito en cabinas profesionales: tiempos de exportación Rekordbox, carcasa de aluminio y formateo FAT32.",
    ["SanDisk Extreme Pro USB 3.2", "Samsung BAR Plus USB 3.1", "Corsair Flash Survivor Stealth"]
  ),
  tx(
    "cabina-streaming-software",
    "single-product",
    "tascam-dr-05x-grabar-sesiones-dj-analisis",
    "tascam dr 05x grabar sesiones dj",
    "Tascam DR-05X para Grabar Sets DJ: Análisis y Conexión Rec Out",
    "Evaluamos la grabadora portátil Tascam DR-05X para capturar tus sesiones desde Rec Out o Booth Out sin clipear: atenuador recomendado, autonomía y comparativa con Zoom H1essential.",
    ["Tascam DR-05X", "Zoom H1essential", "Roland GO:MIXER PRO-X"],
    { day1: true }
  ),
  tx(
    "cabina-streaming-software",
    "single-product",
    "roland-go-mixer-pro-x-streaming-dj-analisis",
    "roland go mixer pro x streaming dj",
    "Roland GO:MIXER PRO-X: Análisis para Directos DJ en TikTok e Instagram",
    "Prueba de la interfaz compacta Roland GO:MIXER PRO-X para transmitir audio estéreo limpio desde tu mesa DJ al móvil en TikTok Live, Instagram y Twitch.",
    ["Roland GO:MIXER PRO-X", "IK Multimedia iRig Stream", "EvermixBox4"]
  ),
  tx(
    "cabina-streaming-software",
    "single-product",
    "vonyx-db3-pro-cabina-dj-plegable-analisis",
    "vonyx db3 pro cabina dj plegable",
    "Vonyx DB3 Pro: Análisis de la Cabina DJ Plegable con Lycra",
    "Revisamos la cabina portátil Vonyx DB3 Pro: peso, tamaño de bandeja para controladoras grandes (DDJ-FLX10 / XDJ-RX3), telas blanca/negra y bolsa de transporte.",
    ["Vonyx DB3 Pro", "Vonyx DB4 Pro", "Gravity FT 01"]
  ),
  // 6 product-type
  tx(
    "cabina-streaming-software",
    "product-type",
    "mejores-pendrives-usb-rekordbox-cdj",
    "mejores pendrives usb rekordbox cdj",
    "Mejores Pendrives USB Rápidos y Fiables para Rekordbox y CDJ",
    "Evita cargas eternas y errores en cabina: comparamos velocidad de escritura real y resistencia en SanDisk Extreme Pro, Samsung BAR Plus, Kingston DataTraveler Max y Corsair.",
    ["SanDisk Extreme Pro USB 3.2", "Samsung BAR Plus USB 3.1", "Kingston DataTraveler Max", "Corsair Flash Survivor Stealth"],
    {
      visualBrief:
        "Sleek metallic high-speed USB flash drives arranged beside a brushed aluminum DJ media player USB port on a minimalist charcoal desk with subtle crimson LED light",
    }
  ),
  tx(
    "cabina-streaming-software",
    "product-type",
    "mejores-soportes-portatil-laptop-para-dj",
    "mejores soportes portatil laptop dj",
    "Mejores Soportes de Portátil (Laptop Stands) Estables para DJ",
    "Comparamos soportes metálicos sin balanceo para cabina y escritorio: Gravity LTS 01 B, Hercules DG400BB, Reloop Laptop Stand y Crane Stand.",
    ["Gravity LTS 01 B", "Hercules DG400BB", "Reloop Laptop Stand Flat"]
  ),
  tx(
    "cabina-streaming-software",
    "product-type",
    "mejores-fundas-maletas-eva-decksaver-controladora-dj",
    "maletas fundas decksaver controladora dj",
    "Mejores Maletas EVA, Mochilas y Cubiertas Decksaver para Controladoras",
    "Cómo elegir la protección exacta para DDJ-FLX4, Inpulse 500, DDJ-FLX10 o XDJ-RX3: UDG Creator Hardcase, Magma CTRL Case, Magma Riot Backpack y Decksaver.",
    ["UDG Creator Controller Hardcase", "Magma CTRL Case", "Decksaver cubierta policarbonato", "Magma Riot DJ-Backpack"],
    { day1: true }
  ),
  tx(
    "cabina-streaming-software",
    "product-type",
    "mejores-interfaces-audio-streaming-dj-tiktok-twitch",
    "interfaces audio streaming dj tiktok twitch",
    "Mejores Interfaces para Transmitir Sesiones DJ en TikTok, Instagram y Twitch",
    "Di adiós al sonido del micrófono del móvil: comparamos IK Multimedia iRig Stream, Roland GO:MIXER PRO-X y Focusrite Scarlett 2i2 para directos estéreo limpios.",
    ["IK Multimedia iRig Stream", "Roland GO:MIXER PRO-X", "Focusrite Scarlett 2i2 4th Gen"]
  ),
  tx(
    "cabina-streaming-software",
    "product-type",
    "mejores-grabadoras-portatiles-para-grabar-sets-dj",
    "grabadoras portatiles grabar sets dj",
    "Mejores Grabadoras Portátiles para Grabar Sesiones DJ en Club y Casa",
    "Captura audio estéreo limpio en 32-bit flotante sin miedo a picos de volumen: Zoom H1essential, Zoom H4essential y Tascam DR-05X/DR-40X.",
    ["Zoom H1essential", "Tascam DR-05X", "Zoom H4essential"]
  ),
  tx(
    "cabina-streaming-software",
    "product-type",
    "mejores-portatiles-laptops-para-dj-stems-rekordbox",
    "mejores portatiles laptops para dj stems",
    "Mejores Portátiles para DJ con Rekordbox, Serato y Stems IA en Vivo",
    "Requisitos reales de CPU, 16 GB+ RAM, SSD NVMe y puertos USB: comparamos MacBook Air/Pro Apple Silicon y portátiles Windows de baja latencia DPC en Amazon.",
    ["Apple MacBook Air M3 16GB", "Apple MacBook Pro M4", "Lenovo ThinkPad / ASUS Zenbook 16GB"]
  ),
  // 1 brand
  tx(
    "cabina-streaming-software",
    "brand",
    "maletas-mochilas-udg-gear-dj-comparativa",
    "maletas mochilas udg gear dj",
    "Maletas y Mochilas UDG Gear para DJ: Creator, Ultimate y Flightcases",
    "Guía de tallas (Medium, Large, Extra Large) y gamas UDG en Amazon para transportar tu controladora, cables, auriculares y portátil con total seguridad.",
    ["UDG Creator Controller Hardcase Medium", "UDG Creator Controller Hardcase Large", "UDG Ultimate Digi Backpack"]
  ),
  // 1 vs-comparison
  tx(
    "cabina-streaming-software",
    "vs-comparison",
    "maleta-eva-semirrigida-vs-flightcase-rigido-dj",
    "maleta eva vs flightcase rigido dj",
    "Maleta Semirrígida EVA (UDG/Magma) vs Flightcase Rígido: ¿Cuál Comprar?",
    "Comparamos peso al hombro, protección frente a golpes en furgoneta, bandeja deslizante para portátil y presupuesto real según tus desplazamientos.",
    ["UDG Creator Controller Hardcase", "Magma Flightcase DJ"]
  ),
  // 22 INFO in Cluster 8 (Google Trends Software, Learning, Streaming & Career)
  info("cabina-streaming-software", "rekordbox-vs-serato-vs-virtualdj-vs-traktor-cual-elegir", "rekordbox vs serato vs virtualdj vs traktor", "Rekordbox vs Serato vs VirtualDJ vs Traktor: Comparativa de Software DJ", "Ventajas técnicas, compatibilidad de controladoras, calidad de Stems IA, precios de licencias y qué programa elegir según tu objetivo musical.", ["Pioneer DJ DDJ-FLX4", "Traktor Kontrol S2 MK3"], { day1: true }),
  info("cabina-streaming-software", "que-es-rueda-camelot-mezcla-armonica-dj", "rueda camelot mezcla armonica dj", "Qué Es la Rueda Camelot y Cómo Hacer Mezcla Armónica Paso a Paso", "Tabla completa de códigos 1A–12B, saltos de energía (+1, -1, +2, cambio A/B) y cómo evitar disonancias vocales en tus transiciones.", ["Pioneer DJ DDJ-FLX4"], { day1: true }),
  info("cabina-streaming-software", "como-hacer-beatmatching-manual-de-oido-principiantes", "como hacer beatmatching manual de oido", "Cómo Hacer Beatmatching Manual de Oído Paso a Paso (Sin Usar SYNC)", "Método estructurado para igualar BPM con el pitch fader, alinear el primer golpe del compás con el jog wheel y salvar cualquier beatgrid defectuoso.", ["Hercules DJControl Inpulse 500"], { day1: true }),
  info("cabina-streaming-software", "estructura-musical-conteo-frases-8-16-32-barras-dj", "estructura musical conteo frases dj", "Estructura Musical para DJs: Conteo de Compases y Frases de 8, 16 y 32 Barras", "El secreto para que tus mezclas suenen naturales: dónde lanzar el tema entrante para que los drops, intros y vocales encajen con precisión matemática.", ["Pioneer DJ DDJ-FLX4"]),
  info("cabina-streaming-software", "como-transmitir-sesiones-dj-en-tiktok-instagram-twitch", "transmitir sesiones dj tiktok instagram twitch", "Cómo Transmitir Sesiones DJ en Directo en TikTok, Instagram y Twitch con Audio Limpio", "Conexión directa desde tu controladora o mezcladora al móvil u OBS Studio evitando saturación, eco ambiental y cortes por copyright.", ["Roland GO:MIXER PRO-X", "IK Multimedia iRig Stream"]),
  info("cabina-streaming-software", "como-ajustar-buffer-size-latencia-audio-asio-coreaudio", "ajustar buffer size latencia dj", "Cómo Ajustar el Buffer Size (Latencia) para Eliminar Chasquidos y Cortes", "Encuentra el punto exacto entre 128 y 512 samples en Windows ASIO y macOS CoreAudio según la potencia de tu portátil y uso de Stems.", ["Pioneer DJ DDJ-FLX4"]),
  info("cabina-streaming-software", "como-optimizar-windows-11-para-pinchar-sin-cortes-dpc", "optimizar windows 11 para dj latencia", "Cómo Optimizar Windows 11 para Pinchar en Directo sin Cortes de Audio", "Plan de energía alto rendimiento, suspensión selectiva USB desactivada, modo avión y diagnóstico de latencia DPC antes de cualquier evento.", ["Pioneer DJ DDJ-FLX4"]),
  info("cabina-streaming-software", "mp3-320-vs-wav-vs-aiff-vs-flac-para-pinchar-club", "mp3 320 vs wav vs aiff vs flac dj", "MP3 320 kbps vs WAV vs AIFF vs FLAC para DJ: Qué Formato Conviene Más", "Comparamos calidad acústica en sistemas PA grandes, soporte de metadatos/carátulas ID3 en CDJ y peso por hora de música.", ["SanDisk Extreme Pro USB 3.2"]),
  info("cabina-streaming-software", "como-detectar-mp3-falsos-reescalados-con-spek", "detectar mp3 falsos spek dj", "Cómo Detectar Archivos MP3 Falsos (Transcodes) con Spek Antes de un Bolo", "Aprende a leer el corte de frecuencia a 16 kHz vs 20 kHz en el espectrograma para eliminar pistas comprimidas que suenan metálicas en club.", ["SanDisk Extreme Pro USB 3.2"]),
  info("cabina-streaming-software", "servicios-streaming-compatibles-dj-apple-music-tidal-beatport", "servicios streaming compatibles software dj", "Servicios de Streaming Compatibles con Software DJ (Apple Music, Tidal, Beatport)", "Por qué Spotify dejó de integrarse en programas DJ y qué plataformas legales funcionan hoy con Rekordbox, Serato, djay Pro y Engine DJ.", ["Pioneer DJ DDJ-FLX4", "Denon DJ SC LIVE 4"]),
  info("cabina-streaming-software", "como-migrar-playlists-y-cues-entre-rekordbox-serato-traktor", "migrar playlists cues rekordbox serato", "Cómo Migrar Playlists, Hot Cues y Beatgrids entre Rekordbox, Serato y Engine", "Flujo seguro usando herramientas especializadas como Lexicon DJ o DJCU para cambiar de plataforma sin perder años de trabajo.", ["Denon DJ SC LIVE 4"]),
  info("cabina-streaming-software", "como-cambiar-de-bpm-drasticamente-en-sesion-open-format", "cambiar bpm drasticamente sesion dj", "5 Técnicas para Cambiar de BPM Drásticamente (Ej. de 95 a 128 BPM)", "Domina el Echo Out, transiciones por loop acortado, pistas puente (transition tracks), backspin limpio y cambio a medio tiempo (Half/Double Time).", ["Pioneer DJ DDJ-FLX10"]),
  info("cabina-streaming-software", "como-mezclar-reggaeton-urbano-sin-choques-vocales", "como mezclar reggaeton urbano dj", "Cómo Mezclar Reggaetón, Urbano y Latin Tech sin Choques de Voces", "Uso de loops instrumentales de 4 compases, aislamiento de batería con Stems IA y cortes precisos en el golpe 1 para mantener el perreo arriba.", ["Pioneer DJ DDJ-FLX4", "AlphaTheta DDJ-GRV6"]),
  info("cabina-streaming-software", "como-mezclar-techno-y-house-transiciones-largas", "como mezclar techno house transiciones largas", "Cómo Mezclar Techno y House con Transiciones Largas de 32 y 64 Tiempos", "Construye tensión progresiva jugando con filtros HPF, ecualización de medios, intercambio de bajos y tercer canal de loops hipnóticos.", ["Allen & Heath Xone:96"]),
  info("cabina-streaming-software", "como-ajustar-beatgrid-manualmente-en-rekordbox-serato", "ajustar beatgrid manualmente rekordbox serato", "Cómo Corregir un Beatgrid Mal Analizado en Rekordbox y Serato", "Solución definitiva para temas disco, funk, salsa o electrónica antigua con tempo humano donde la rejilla automática se desplaza.", ["Pioneer DJ DDJ-FLX4"]),
  info("cabina-streaming-software", "altura-ergonomica-ideal-mesa-cabina-dj-sin-dolor-espalda", "altura ideal mesa cabina dj", "Altura Ideal de una Mesa de DJ Según tu Estatura (Adiós al Dolor Lumbar)", "Regla ergonómica exacta (88 a 98 cm según estatura), profundidad mínima para platos o controladora y cómo elevar una mesa normal de escritorio.", ["Vonyx DB3 Pro", "Gravity FT 01"]),
  info("cabina-streaming-software", "checklist-tecnica-primer-evento-boda-dj-movil", "checklist primer evento boda dj movil", "Checklist Técnica Completa para tu Primer Evento o Boda como DJ Móvil", "Lista verificable de cables de respaldo, adaptadores, 3 USBs, micrófono de reserva, regletas y plan B ante fallo del portátil.", ["Vonyx DB3 Pro", "UDG Creator Hardcase"]),
  info("cabina-streaming-software", "como-grabar-tu-sesion-dj-en-rekordbox-serato-sin-saturar", "grabar sesion dj rekordbox serato", "Cómo Grabar tu Sesión DJ Internamente en Rekordbox, Serato y VirtualDJ", "Ajuste del headroom de grabación (-6 dB), por qué el streaming bloquea la grabación interna y cómo usar una grabadora externa como alternativa.", ["Tascam DR-05X", "Zoom H1essential"]),
  info("cabina-streaming-software", "como-hacer-un-warm-up-dj-set-abrir-pista-correctamente", "como hacer warm up dj set", "Cómo Construir un Warm-Up DJ Set Perfecto sin Quemar la Pista", "Gestión del rango de BPM, curva de energía progresiva y respeto al headliner para ganarte residencias en clubes y terrazas.", ["Pioneer DJ XDJ-RX3"]),
  info("cabina-streaming-software", "errores-comunes-al-aprender-a-pinchar-desde-cero", "errores comunes aprender a pinchar dj", "Los 9 Errores Más Comunes al Aprender a Pinchar (y Cómo Corregirlos Hoy)", "Desde abusar de efectos y solapar dos bajos hasta descargar música en baja calidad o descuidar el fraseo: hoja de ruta práctica.", ["Pioneer DJ DDJ-FLX4", "Hercules DJControl Inpulse 500"]),
  info("cabina-streaming-software", "requisitos-portatil-para-pinchar-con-stems-en-tiempo-real", "requisitos portatil dj stems ia", "Requisitos Reales de Portátil (CPU, RAM y GPU) para Stems IA sin Tirones", "Por qué 8 GB de RAM ya se quedan cortos al separar Stems en vivo en Rekordbox 7, Serato 3 y VirtualDJ y qué especificaciones priorizar.", ["Apple MacBook Air M3 16GB"]),
  info("cabina-streaming-software", "como-usar-quantize-y-snap-en-software-dj", "que es quantize snap software dj", "Qué Son Quantize y Snap en Rekordbox y Serato (y Cuándo Desactivarlos)", "Clava Hot Cues y Loops al milisegundo durante la mezcla electrónica y desactiva Quantize cuando quieras hacer finger-drumming o scratch expresivo.", ["Pioneer DJ DDJ-FLX4"]),
];

// =========================================================================
// DAY-1 SELECTION (60 items: 36 TX incl. 20 images + 24 INFO, 7-8 per cluster)
// =========================================================================
const CLUSTERS_ORDER = [
  "controladoras-dj",
  "sistemas-autonomos-reproductores",
  "giradiscos-vinilo-dvs",
  "mezcladoras-audio-conexiones",
  "altavoces-monitores-pa",
  "auriculares-monitoreo-dj",
  "iluminacion-efectos-eventos",
  "cabina-streaming-software",
];

// Target Day-1 counts per cluster summing to 60 (36 TX + 24 INFO):
// Each cluster gets 3 Day-1 INFO (= 24 INFO total), and TX: C1=5+3=8? Wait let's keep 7-8 total per cluster:
// C1: 8 (5 TX + 3 INFO) -> wait total TX Day-1 needs to be 36, so:
// C1: 5 TX? Let's make:
// C1: 5 TX (all 5 img) + 3 extra TX? Wait: if 36 TX + 24 INFO = 60 across 8 clusters:
// Average = 7.5 per cluster -> four clusters have 8, four clusters have 7!
// Let's set exact Day-1 targets per cluster:
// C1: 5 TX + 3 INFO = 8
// C2: 5 TX + 3 INFO = 8
// C3: 4 TX + 3 INFO = 7
// C4: 5 TX + 3 INFO = 8
// C5: 5 TX + 3 INFO = 8
// C6: 4 TX + 3 INFO = 7
// C7: 4 TX + 3 INFO = 7
// C8: 4 TX + 3 INFO = 7
// Sum TX: 5+5+4+5+5+4+4+4 = 36 TX! Sum INFO: 3*8 = 24 INFO! Grand Total Day-1 = 60!
const DAY1_TX_QUOTA = {
  "controladoras-dj": 5,
  "sistemas-autonomos-reproductores": 5,
  "giradiscos-vinilo-dvs": 4,
  "mezcladoras-audio-conexiones": 5,
  "altavoces-monitores-pa": 5,
  "auriculares-monitoreo-dj": 4,
  "iluminacion-efectos-eventos": 4,
  "cabina-streaming-software": 4,
};
// Wait: in Cluster 1 we had 5 images + 3 forced day1 (flx2, grv6, vs). To keep Day-1 TX = 36 and 7-8 per cluster,
// let's make C1 have 6 TX + 2 INFO = 8, or adjust C1=6 TX + 2 INFO? Wait: let's keep >= 3 INFO or 2-3 INFO per cluster!
// Actually if C1 has 6 TX (5 images + alphatheta-ddj-flx2-analisis pilot!) + 2 INFO = 8,
// and C2: 5 TX + 3 INFO = 8, C3: 4 TX + 3 INFO = 7, C4: 4 TX + 4 INFO = 8, C5: 5 TX + 3 INFO = 8, C6: 4 TX + 3 INFO = 7, C7: 4 TX + 3 INFO = 7, C8: 4 TX + 3 INFO = 7 ->
// Sum TX = 6+5+4+4+5+4+4+4 = 36 TX! Sum INFO = 2+3+3+4+3+3+3+3 = 24 INFO! Total = 60, every cluster has 7 or 8 Day-1 articles!
const DAY1_TX_TARGET = {
  "controladoras-dj": 6,
  "sistemas-autonomos-reproductores": 5,
  "giradiscos-vinilo-dvs": 4,
  "mezcladoras-audio-conexiones": 4,
  "altavoces-monitores-pa": 5,
  "auriculares-monitoreo-dj": 4,
  "iluminacion-efectos-eventos": 4,
  "cabina-streaming-software": 4,
};
const DAY1_INFO_TARGET = {
  "controladoras-dj": 2,
  "sistemas-autonomos-reproductores": 3,
  "giradiscos-vinilo-dvs": 3,
  "mezcladoras-audio-conexiones": 4,
  "altavoces-monitores-pa": 3,
  "auriculares-monitoreo-dj": 3,
  "iluminacion-efectos-eventos": 3,
  "cabina-streaming-software": 3,
};

const day1Set = new Set();
for (const c of CLUSTERS_ORDER) {
  const cTx = RAW_ITEMS.filter((it) => it.cluster === c && it.type === "transactional");
  // Prioritize requiresImage first, then forceDay1, then top-ranking, then others
  const sortedTx = [...cTx].sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.forceDay1 !== b.forceDay1) return a.forceDay1 ? -1 : 1;
    if ((a.transactionalSubtype === "top-ranking") !== (b.transactionalSubtype === "top-ranking")) {
      return a.transactionalSubtype === "top-ranking" ? -1 : 1;
    }
    return 0;
  });
  for (const it of sortedTx.slice(0, DAY1_TX_TARGET[c])) {
    day1Set.add(it.slug);
  }

  const cInfo = RAW_ITEMS.filter((it) => it.cluster === c && it.type === "informational");
  const sortedInfo = [...cInfo].sort((a, b) => (a.forceDay1 === b.forceDay1 ? 0 : a.forceDay1 ? -1 : 1));
  for (const it of sortedInfo.slice(0, DAY1_INFO_TARGET[c])) {
    day1Set.add(it.slug);
  }
}

// =========================================================================
// VAULT ROUND-ROBIN SCHEDULER (240 items = 2/day x 120 days, diff clusters per day)
// =========================================================================
const vaultTxPool = RAW_ITEMS.filter((it) => !day1Set.has(it.slug) && it.type === "transactional");
const vaultInfoPool = RAW_ITEMS.filter((it) => !day1Set.has(it.slug) && it.type === "informational");

// Group into per-cluster queues for balanced Round-Robin
function buildClusterQueues(items) {
  const map = new Map();
  for (const c of CLUSTERS_ORDER) map.set(c, []);
  for (const it of items) map.get(it.cluster).push(it);
  return map;
}

const txQueues = buildClusterQueues(vaultTxPool);
const infoQueues = buildClusterQueues(vaultInfoPool);

function popLargestQueue(queues, excludeCluster = null) {
  let bestCluster = null;
  let bestLen = 0;
  for (const [c, arr] of queues.entries()) {
    if (c === excludeCluster) continue;
    if (arr.length > bestLen) {
      bestLen = arr.length;
      bestCluster = c;
    }
  }
  if (!bestCluster) return null;
  return queues.get(bestCluster).shift();
}

const scheduledVault = [];
const totalVaultCount = vaultTxPool.length + vaultInfoPool.length;
const totalDays = Math.ceil(totalVaultCount / 2);

for (let day = 1; day <= totalDays; day++) {
  const releaseAt = addDaysIso(LAUNCH_DATE, day);
  // Pick slot 1 (prefer TX while available, else INFO)
  let first = popLargestQueue(txQueues) || popLargestQueue(infoQueues);
  if (!first) break;
  scheduledVault.push({ item: first, releaseAt });

  // Pick slot 2 (prefer opposite type AND strictly different cluster!)
  let second =
    first.type === "transactional"
      ? popLargestQueue(infoQueues, first.cluster) || popLargestQueue(txQueues, first.cluster)
      : popLargestQueue(txQueues, first.cluster) || popLargestQueue(infoQueues, first.cluster);
  if (second) {
    scheduledVault.push({ item: second, releaseAt });
  }
}

const releaseMap = new Map();
for (const it of RAW_ITEMS) {
  if (day1Set.has(it.slug)) {
    releaseMap.set(it.slug, { seoStatus: "indexed", releaseAt: LAUNCH_DATE });
  }
}
for (const entry of scheduledVault) {
  releaseMap.set(entry.item.slug, { seoStatus: "vault", releaseAt: entry.releaseAt });
}

// Build final plan with safe chronological relatedClusterSlugs (target.releaseAt <= own.releaseAt)
const finalPlan = RAW_ITEMS.map((raw, idx) => {
  const sched = releaseMap.get(raw.slug);
  return {
    id: idx + 1,
    type: raw.type,
    transactionalSubtype: raw.transactionalSubtype,
    cluster: raw.cluster,
    slug: raw.slug,
    primaryKeyword: raw.primaryKeyword,
    secondaryKeywords: raw.secondaryKeywords,
    searchIntentSummary: raw.searchIntentSummary,
    title: raw.title,
    metaDescription: raw.metaDescription,
    relatedClusterSlugs: [],
    amazonBrandsModels: raw.amazonBrandsModels,
    targetWords: raw.targetWords,
    minWords: raw.minWords,
    requiresImage: raw.requiresImage,
    uniqueVisualBrief: raw.uniqueVisualBrief,
    seoStatus: sched.seoStatus,
    releaseAt: sched.releaseAt,
    status: "pending",
  };
});

// Sort cleanly: Day-1 requiresImage first -> Day-1 other TX -> Day-1 INFO -> Vault by chronological releaseAt
finalPlan.sort((a, b) => {
  if (a.seoStatus !== b.seoStatus) return a.seoStatus === "indexed" ? -1 : 1;
  if (a.seoStatus === "indexed") {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    return a.id - b.id;
  }
  if (a.releaseAt !== b.releaseAt) return a.releaseAt.localeCompare(b.releaseAt);
  return a.id - b.id;
});

// Re-number IDs 1..300 cleanly
finalPlan.forEach((item, i) => {
  item.id = i + 1;
});

// Assign 3-4 strictly valid chronological relatedClusterSlugs per item
for (const item of finalPlan) {
  const eligibleSameCluster = finalPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prefer Day-1 pillars + opposite type for strong topical authority
  eligibleSameCluster.sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if ((a.type !== item.type) !== (b.type !== item.type)) return a.type !== item.type ? -1 : 1;
    return a.releaseAt.localeCompare(b.releaseAt);
  });
  item.relatedClusterSlugs = eligibleSameCluster.slice(0, 4).map((o) => o.slug);
}

const outDir = path.join(process.cwd(), "data");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "seo-plan.json");
const compact = "[\n" + finalPlan.map((row) => JSON.stringify(row)).join(",\n") + "\n]\n";
fs.writeFileSync(outPath, compact, "utf8");

console.log(`Generated ${finalPlan.length} items -> ${outPath}`);
