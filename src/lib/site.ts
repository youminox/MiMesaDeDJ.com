export const SITE_DOMAIN = "MiMesaDeDJ.com";
export const SITE_NAME = "Mi Mesa de DJ";
export const SITE_URL = "https://mimesadedj.com";
export const SITE_TAGLINE =
  "Configurador de Cabina DJ, Comparativas de Equipamiento y Guías de Mezcla";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "controladoras-dj",
    name: "Controladoras DJ USB, 4 Canales y Stems",
    shortName: "Controladoras DJ",
    icon: "🎛️",
    badge: "Pioneer DDJ-FLX4 · AlphaTheta DDJ-GRV6 · Hercules Inpulse · Numark · Roland",
    accent: "#c8101a",
    description:
      "Análisis profundos, rankings y duelos de controladoras DJ de 2 y 4 canales para Rekordbox, Serato DJ, VirtualDJ y Traktor, junto a guías de mapeo MIDI, Stems por IA y jog wheels.",
    seoTitle: "Controladoras DJ para Principiantes y Profesionales (Pioneer, Hercules, Numark)",
    seoDescription:
      "Compara Pioneer DJ DDJ-FLX4, AlphaTheta DDJ-FLX2 y DDJ-GRV6, DDJ-FLX10, Hercules Inpulse 500, Numark Mixtrack Platinum FX, Traktor S4 y Roland DJ en Amazon.",
  },
  {
    id: "sistemas-autonomos-reproductores",
    name: "Sistemas DJ Todo en Uno y Reproductores CDJ/XDJ",
    shortName: "Autónomos y CDJ",
    icon: "💿",
    badge: "Denon SC LIVE 4 · Prime 4+ · Pioneer XDJ-RX3 · AlphaTheta OMNIS-DUO · CDJ-3000",
    accent: "#0a2a9c",
    description:
      "Equipos standalone sin ordenador con Wi-Fi y batería, reproductores profesionales de club CDJ y XDJ, además de guías de exportación USB en Rekordbox, Engine DJ y solución de errores.",
    seoTitle: "Sistemas DJ Todo en Uno (Standalone) y Reproductores CDJ/XDJ sin Ordenador",
    seoDescription:
      "Analizamos Denon DJ SC LIVE 4, Prime 4+, Prime GO+, Pioneer XDJ-RX3, XDJ-RR, AlphaTheta OMNIS-DUO, XDJ-AZ, CDJ-3000 y Numark Mixstream Pro+.",
  },
  {
    id: "giradiscos-vinilo-dvs",
    name: "Giradiscos de Tracción Directa, Agujas y Vinilo DVS",
    shortName: "Giradiscos y Vinilo",
    icon: "📀",
    badge: "Pioneer PLX-1000 · Audio-Technica AT-LP140XP · Reloop RP-7000 · Ortofon Concorde",
    accent: "#7a4a00",
    description:
      "Tornamesas de alto par motor para club y scratch, cápsulas y agujas Ortofon Concorde, calibración exacta de contrapeso/antiskating y configuración de sistemas DVS con código de tiempo.",
    seoTitle: "Giradiscos DJ de Tracción Directa, Cápsulas Ortofon y Guías de Vinilo DVS",
    seoDescription:
      "Compara Pioneer PLX-500 y PLX-1000, Audio-Technica AT-LP140XP y AT-LP120XUSB, Reloop RP-7000 MK2 y cápsulas Ortofon Concorde MKII para mezcla y scratch.",
  },
  {
    id: "mezcladoras-audio-conexiones",
    name: "Mezcladoras DJ, Ganancia, Cables y Conexiones",
    shortName: "Mezcladoras y Audio",
    icon: "🎚️",
    badge: "Allen & Heath Xone:96 · Pioneer DJM-A9 · DJM-250MK2 · Numark Scratch · XLR/RCA",
    accent: "#100d0c",
    description:
      "Mesas de mezclas de 2 y 4 canales analógicas, digitales, rotativas y de batalla, combinadas con diagramas de conexión XLR/TRS/RCA, estructura de ganancia y eliminación de ruido de masa.",
    seoTitle: "Mesas de Mezclas DJ (2 y 4 Canales) y Guías de Conexiones de Audio",
    seoDescription:
      "Analizamos Allen & Heath Xone:96, Xone:92 y Xone:23C, Pioneer DJM-250MK2, DJM-450, DJM-A9, DJM-S5, Numark Scratch, Omnitronic rotativas y ruteo de cabina.",
  },
  {
    id: "altavoces-monitores-pa",
    name: "Monitores de Estudio Activos y Altavoces PA para Eventos",
    shortName: "Altavoces y Monitores",
    icon: "🔊",
    badge: "Pioneer DM-50D · KRK Rokit 5 · Yamaha HS5 · JBL EON715 · Mackie Thump · EV ZLX",
    accent: "#9e3315",
    description:
      "Monitores nearfield para practicar en casa sin fatiga, altavoces PA autoamplificados y subwoofers para eventos móviles, acústica doméstica y cálculo de potencia RMS según aforo.",
    seoTitle: "Monitores Activos para DJ en Casa y Altavoces PA para Fiestas y Eventos",
    seoDescription:
      "Compara Pioneer DM-40D y DM-50D, KRK Rokit 5, Yamaha HS5, Adam T5V, JBL EON715, Mackie Thump215, Alto TS412, Electro-Voice ZLX-12P-G2 y QSC K12.2.",
  },
  {
    id: "auriculares-monitoreo-dj",
    name: "Auriculares DJ Cerrados y Preescucha en Cabina",
    shortName: "Auriculares DJ",
    icon: "🎧",
    badge: "Sennheiser HD 25 · Pioneer HDJ-X7/CUE1 · Audio-Technica ATH-M50x · AIAIAI TMA-2",
    accent: "#0a2a9c",
    description:
      "Auriculares supraaurales y circumaurales cerrados con alto aislamiento acústico y SPL, repuestos de almohadillas y cables, técnica de preescucha CUE/Master y protección auditiva.",
    seoTitle: "Auriculares DJ Cerrados Profesionales y Económicos (Sennheiser, Pioneer, ATH)",
    seoDescription:
      "Analizamos Sennheiser HD 25, Pioneer HDJ-CUE1, HDJ-X5 y HDJ-X7, Audio-Technica ATH-M50x, AIAIAI TMA-2 DJ, Technics EAH-DJ1200 y Sony MDR-7506.",
  },
  {
    id: "iluminacion-efectos-eventos",
    name: "Iluminación LED, Cabezas Móviles, DMX y Humo",
    shortName: "Iluminación y DMX",
    icon: "💡",
    badge: "Chauvet DJ GigBAR Move · Betopper Spot/PAR · BeamZ Humo · Control DMX512",
    accent: "#7a4a00",
    description:
      "Barras todo en uno para bodas y fiestas, cabezas móviles LED, focos PAR RGBW, máquinas de humo/haze y guías prácticas de protocolo DMX512, direccionamiento y sincronización SoundSwitch.",
    seoTitle: "Iluminación LED para DJ, Cabezas Móviles, Humo y Control DMX512",
    seoDescription:
      "Compara Chauvet DJ GigBAR Move ILS y GigBAR 2, cabezas móviles Betopper, focos PAR LED, máquinas de humo Hurricane y BeamZ, e interfaces DMX.",
  },
  {
    id: "cabina-streaming-software",
    name: "Mesas de Cabina, Transporte, Streaming y Software DJ",
    shortName: "Cabina y Software",
    icon: "💻",
    badge: "Vonyx DB3 · Gravity · Decksaver · UDG · Rekordbox · Serato · VirtualDJ · Stems IA",
    accent: "#c8101a",
    description:
      "Mesas DJ plegables, soportes de laptop, fundas Decksaver, maletas UDG/Magma, pendrives rápidos CDJ, interfaces de streaming y todas las guías de software, Rueda Camelot y beatmatching.",
    seoTitle: "Mesas de Cabina DJ, Accesorios, Streaming en Directo y Software de Mezcla",
    seoDescription:
      "Analizamos cabinas Vonyx, mesas Gravity, Decksaver, maletas UDG y Magma, SanDisk Extreme Pro USB, Roland GO:MIXER y guías de Rekordbox, Serato, VirtualDJ y Stems IA.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
