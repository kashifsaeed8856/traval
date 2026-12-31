import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogCategoryPage } from "@/components/shared/CatalogCategoryPage";
import { catalogCategories, getCatalogCategory } from "@/lib/catalog-categories";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return catalogCategories.sports.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  return { title: getCatalogCategory("sports", category)?.label ?? "Sports" };
}

export default async function SportsCategoryRoute({ params }: PageProps) {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("sports", category);
  if (!selectedCategory) notFound();

  return <CatalogCategoryPage category={selectedCategory.label} section="Sports" sectionHref="/sports" />;
}
