import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Información sobre tratamiento de datos personales, cookies, Google AdSense, enlaces de afiliados de Amazon y chat online en MiMesaDeDJ.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 sm:p-10 break-words">
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Política de Privacidad
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          El titular responsable de <strong>{SITE_DOMAIN}</strong> es{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold underline">
            {LEGAL_OWNER.name}
          </Link>
          , domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de
          contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="text-xl font-black text-[#100d0c]">1. Datos que recopilamos</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Puedes navegar por {SITE_DOMAIN} y usar el Configurador Interactivo de Cabina DJ sin
          registrarte. Únicamente almacenamos de forma local en tu navegador tu preferencia de tienda
          Amazon (España o USA/Latam) y, si utilizas voluntariamente nuestro chat de asistencia
          técnica, los mensajes enviados junto a un identificador anónimo de sesión para responder
          tus preguntas y mejorar la precisión de las recomendaciones.
        </p>
        <h2 className="text-xl font-black text-[#100d0c]">2. Publicidad de Google AdSense y Cookies</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Este sitio utiliza Google AdSense para mostrar anuncios. Proveedores externos, incluido
          Google, utilizan cookies para publicar anuncios basados en visitas anteriores del usuario a
          este o a otros sitios web. Puedes gestionar o inhabilitar la publicidad personalizada en la
          configuración de anuncios de Google.
        </p>
        <h2 className="text-xl font-black text-[#100d0c]">3. Enlaces de Afiliado y Derechos</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Al pulsar enlaces hacia Amazon.es o Amazon.com pasas a regirte por la política de privacidad
          de Amazon. Para ejercer derechos de acceso, rectificación o eliminación de cualquier
          consulta enviada por correo o chat, escríbenos a{" "}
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
