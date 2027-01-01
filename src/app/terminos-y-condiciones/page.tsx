import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones de Uso — ${SITE_DOMAIN}`,
  description:
    "Condiciones de acceso, uso del configurador de presupuestos DJ, propiedad intelectual y limitación de responsabilidad de MiMesaDeDJ.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Términos y Condiciones de Uso
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          El acceso y uso de <strong>{SITE_DOMAIN}</strong>, titularidad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address}), implica la aceptación de estos términos.
        </p>
        <h2 className="text-xl font-black text-[#100d0c]">1. Naturaleza Informativa y Estimaciones</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Todas las guías, comparativas técnicas y resultados del Configurador Interactivo de Cabina
          DJ tienen finalidad informativa y orientativa. Las estimaciones de precios en euros o
          dólares son aproximadas y pueden variar según promociones, impuestos y disponibilidad real
          en Amazon España o Amazon Estados Unidos.
        </p>
        <h2 className="text-xl font-black text-[#100d0c]">2. Propiedad Intelectual y Marcas</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Todos los textos, arquitectura editorial y código del sitio pertenecen a{" "}
          {LEGAL_OWNER.name}. Las marcas mencionadas (Pioneer DJ, AlphaTheta, Numark, Denon DJ,
          Hercules, Roland, Allen &amp; Heath, Sennheiser, KRK, Audio-Technica, JBL, Chauvet DJ,
          etc.) son marcas registradas de sus respectivos fabricantes y se citan únicamente con fines
          informativos y comparativos.
        </p>
        <h2 className="text-xl font-black text-[#100d0c]">3. Contacto</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Cualquier comunicación sobre estos términos puede dirigirse a{" "}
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
