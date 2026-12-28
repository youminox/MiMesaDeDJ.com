import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Equipamiento DJ — ${SITE_DOMAIN}`,
  description:
    "Explora nuestro archivo completo de análisis de controladoras, sistemas standalone, giradiscos, mesas de mezclas, auriculares, monitores PA, iluminación DMX y guías de mezcla DJ.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías, Rankings y Análisis de Equipamiento DJ"
      badge="Archivo Completo Verificado · 0% Relleno"
      description="Todas las publicaciones activas de MiMesaDeDJ.com ordenadas por comparativas destacadas, modelos reales en Amazon y guías técnicas de cabina."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
