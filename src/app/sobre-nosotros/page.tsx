import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce la misión y el método técnico de evaluación de controladoras, mezcladoras, altavoces, auriculares e iluminación DJ en MiMesaDeDJ.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2rem] bg-[#100d0c] p-7 text-[#ece0d8] sm:p-10">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-xs font-bold uppercase text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Sobre {SITE_NAME}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#ece0d8]/80">
            {SITE_DOMAIN} es un medio técnico independiente propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            ({LEGAL_OWNER.address}), dedicado a ayudar a DJs en español a diseñar cabinas coherentes,
            compatibles y sin gastos superfluos.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 sm:p-9 space-y-5">
          <h2 className="text-2xl font-black text-[#100d0c]">
            Cómo Investigamos y Evaluamos los Equipos DJ
          </h2>
          <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
            Cada reseña, ranking y duelo directo publicado en {SITE_DOMAIN} pasa por cinco filtros
            técnicos verificables:
          </p>
          <ul className="space-y-3 text-[15.5px] leading-relaxed text-[#100d0c]/85">
            <li><strong>1. Conectividad real sin engaños:</strong> distinguimos siempre salidas no balanceadas (RCA) de balanceadas (XLR / Jack TRS), entradas Phono/Line, alimentación USB-C y compatibilidad DVS.</li>
            <li><strong>2. Ecosistema de software y Stems:</strong> comprobamos qué licencias incluye cada equipo por hardware (Rekordbox, Serato DJ Lite/Pro, VirtualDJ, Traktor, Engine DJ) y su carga de CPU/GPU al separar Stems.</li>
            <li><strong>3. Potencia y presión acústica honestas:</strong> evaluamos vatios RMS continuos y dB SPL reales, descartando cifras pico infladas que distorsionan en fiestas.</li>
            <li><strong>4. Ergonomía, durabilidad y repuestos:</strong> valoramos calidad de crossfaders, jog wheels, piezas reemplazables (como cables y almohadillas en Sennheiser HD 25) y disponibilidad de Decksaver o maletas UDG/Magma.</li>
            <li><strong>5. Transparencia comercial total:</strong> las marcas no compran posiciones en nuestros rankings; los ingresos por afiliación de Amazon y Google AdSense sostienen la plataforma sin comprometer la honestidad de nuestros puntos débiles.</li>
          </ul>
          <p className="text-sm text-[#100d0c]/75">
            Contacto editorial:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
