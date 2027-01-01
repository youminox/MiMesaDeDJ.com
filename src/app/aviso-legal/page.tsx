import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del propietario legal de MiMesaDeDJ.com y vías de contacto oficial.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Aviso Legal y Contacto
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          En cumplimiento con el deber de transparencia editorial e información al usuario, se hace
          constar que el sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de:
        </p>
        <ul className="space-y-2 rounded-2xl bg-[#f5ede8] p-5 text-sm text-[#100d0c]">
          <li>
            <strong>Propietario Legal:</strong>{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-black underline">
              {LEGAL_OWNER.name}
            </Link>
          </li>
          <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
          <li>
            <strong>Correo Electrónico:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
          <li><strong>Dominio:</strong> {SITE_DOMAIN}</li>
        </ul>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          {SITE_DOMAIN} no comercializa directamente productos físicos; actúa como plataforma
          independiente de asesoramiento técnico, cálculo de presupuestos de cabina DJ y enlace hacia
          comercios externos como Amazon España y Amazon Estados Unidos.
        </p>
      </div>
      </div>
    </section>
  );
}
