import type { Metadata } from "next";
import DJBoothConfigurator from "@/components/DJBoothConfigurator";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Configurador Interactivo de Cabina DJ y Presupuesto — ${SITE_DOMAIN}`,
  description:
    "Calcula en segundos el presupuesto real para montar tu cabina de DJ en casa, streaming o eventos móviles con equipos compatibles de Pioneer DJ, AlphaTheta, Hercules, Denon DJ y KRK en Amazon.",
  alternates: { canonical: `${SITE_URL}/configurador/` },
};

export default function ConfiguratorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-20">
      <DJBoothConfigurator publishedSlugs={publishedSlugs} />
    </div>
  );
}
