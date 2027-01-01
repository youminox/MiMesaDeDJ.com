import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Declaración de divulgación y participación en el Programa de Afiliados de Amazon España (amazon.es) y Amazon Estados Unidos/Latinoamérica (amazon.com).",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Aviso de Afiliados de Amazon
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address}), participa en el <strong>Programa de Afiliados de Amazon EU</strong>{" "}
          (<code>amazon.es</code>) y en el <strong>Amazon Services LLC Associates Program</strong>{" "}
          (<code>amazon.com</code>), programas de publicidad para afiliados diseñados para ofrecer a
          los sitios web un modo de obtener comisiones por publicidad mediante enlaces hacia Amazon.
        </p>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          <strong>En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
        </p>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          Hacer clic en nuestros botones hacia Amazon no incrementa en absoluto el precio que pagas
          por tus controladoras, mesas de mezclas, auriculares, monitores, iluminación o accesorios.
          Los precios y la disponibilidad en Amazon pueden cambiar en cualquier momento y prevalecen
          siempre las condiciones mostradas en Amazon en el instante de la compra.
        </p>
        <p className="text-sm text-[#100d0c]/75">
          Para cualquier consulta sobre nuestra política comercial o divulgación de enlaces, escribe
          a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
      </div>
    </section>
  );
}
