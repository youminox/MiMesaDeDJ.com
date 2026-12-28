import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, Number.parseInt(page, 10) || 1);
  return {
    title: `Guías y Comparativas de Equipamiento DJ — Página ${pageNum} | ${SITE_DOMAIN}`,
    description:
      "Archivo paginado de análisis de controladoras, mezcladoras, auriculares, altavoces e iluminación DJ en Amazon.",
    alternates: {
      canonical:
        pageNum === 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number.parseInt(page, 10);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title="Guías, Rankings y Análisis de Equipamiento DJ"
      badge={`Archivo Completo · Página ${pageNum}`}
      description="Todas las publicaciones activas de MiMesaDeDJ.com sobre cabinas DJ, controladoras, sonido PA, iluminación DMX y software."
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
