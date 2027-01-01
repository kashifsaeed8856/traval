import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogListing } from "@/components/products/CatalogListing";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogCategories, getCatalogCategory } from "@/lib/catalog-categories";
import { catalogProducts, getRelatedCatalogProducts } from "@/lib/home-products";
import { categoryMetadata } from "@/lib/seo-metadata";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return catalogCategories.sports.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const title = getCatalogCategory("sports", category)?.label ?? "Sports";
  const productCount = catalogProducts.filter((product) => product.categorySlugs?.includes(category)).length;
  return categoryMetadata(title, `/product-category/${category}`, productCount);
}

async function SportsCategoryContent({ params }: PageProps) {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("sports", category);
  if (!selectedCategory) notFound();

  const products = catalogProducts.filter((product) => product.categorySlugs?.includes(category));

  return (
    <SportsCategoryFrame title={selectedCategory.label}>
      <CatalogListing products={products} categorySlug={category} relatedProducts={getRelatedCatalogProducts(category)} />
    </SportsCategoryFrame>
  );
}

export default function SportsCategoryRoute({ params }: PageProps) {
  return (
    <Suspense fallback={<SportsCategoryFrame title="Sports"><div className="h-28 animate-pulse rounded-xl border border-zinc-200 bg-zinc-50" /></SportsCategoryFrame>}>
      <SportsCategoryContent params={params} />
    </Suspense>
  );
}
