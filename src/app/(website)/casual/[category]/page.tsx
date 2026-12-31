import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogCategoryPage } from "@/components/shared/CatalogCategoryPage";
import { catalogCategories, getCatalogCategory } from "@/lib/catalog-categories";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return catalogCategories.casual.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  return { title: getCatalogCategory("casual", category)?.label ?? "Casual" };
}

export default async function CasualCategoryRoute({ params }: PageProps) {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("casual", category);
  if (!selectedCategory) notFound();

  return <CatalogCategoryPage category={selectedCategory.label} section="Casual" sectionHref="/casual" />;
}
