import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { CatalogListing } from "@/components/products/CatalogListing";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogCategories } from "@/lib/catalog-categories";
import { catalogProducts, getRelatedCatalogProducts } from "@/lib/home-products";
import { categoryMetadata } from "@/lib/seo-metadata";
import importedCategories from "@/lib/imported-categories.json";

type PageProps = { params: Promise<{ slug: string[] }> };
const extraCategories = [
  { label: "Hot Products (Featured)", slug: "hot-products-featured" },
  { label: "Hot Products (New)", slug: "hot-products-new" },
  { label: "Hot Products (On sale)", slug: "hot-products-on-sale" },
  { label: "Hoodies", slug: "hoodies" },
  { label: "T-Shirts", slug: "t-shirts" },
  { label: "The Hundred", slug: "the-hundred" },
  { label: "Custom Kits", slug: "customized" },
  { label: "Accessories", slug: "accessories" },
  { label: "Best Seller", slug: "best-seller" },
  { label: "Collection", slug: "collection" },
];
type SourceCategory = { id: number; label: string; slug: string; description: string; parentId: number; productCount: number };
type CategoryPageCategory = Omit<SourceCategory, "id"> & { path: string };
const sourceCategories = importedCategories as SourceCategory[];
const configuredCategories: CategoryPageCategory[] = [...catalogCategories.sports, ...catalogCategories.sportswear, ...catalogCategories.casual, ...extraCategories].map((item) => ({ ...item, description: "", parentId: 0, productCount: 0, path: item.slug }));
const categoryById = new Map(sourceCategories.map((category) => [category.id, category]));
function sourcePath(category: SourceCategory): string {
  const parent = categoryById.get(category.parentId);
  return parent ? `${sourcePath(parent)}/${category.slug}` : category.slug;
}
const allCategories = [...new Map<string, CategoryPageCategory>([...configuredCategories, ...sourceCategories.map((category) => ({ ...category, path: sourcePath(category) }))].map((category) => [category.path, category])).values()];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug.join("/") === "customized") {
    return { alternates: { canonical: "/custom-kits/" }, title: "Custom Kits | Salman Sports" };
  }
  const category = allCategories.find((item) => item.path === slug.join("/"));
  if (!category) return { title: "Product category", robots: { index: false, follow: true } };
  const productCount = catalogProducts.filter((product) => product.categorySlugs?.includes(category.slug)).length;
  return categoryMetadata(category.label, `/product-category/${slug.join("/")}`, productCount);
}

export function generateStaticParams() {
  return allCategories.map(({ path }) => ({ slug: path.split("/") }));
}

async function SourceCategoryContent({ params }: PageProps) {
  const { slug } = await params;
  const category = allCategories.find((item) => item.path === slug.join("/"));
  if (!category) notFound();
  const products = catalogProducts.filter((product) => {
    const linkSlug = product.categoryHref.split("/").filter(Boolean).at(-1);
    return product.categorySlugs?.includes(category.slug) || linkSlug === category.slug || product.category.toLowerCase().replaceAll(" ", "-") === category.slug;
  });

  if (category.slug === "customized") permanentRedirect("/custom-kits/");

  return (
    <SportsCategoryFrame title={category.label}>
      {products.length ? <CatalogListing products={products} categorySlug={category.slug} relatedProducts={getRelatedCatalogProducts(category.slug)} /> : <p className="border border-zinc-200 bg-zinc-50 p-6 text-sm leading-6 text-zinc-600">No products are currently mapped to this source category. Refresh the source catalog import to check for new listings.</p>}
    </SportsCategoryFrame>
  );
}

function CategoryPageFallback() {
  return (
    <SportsCategoryFrame title="Loading category"><div aria-busy="true" className="h-28 animate-pulse rounded-xl border border-zinc-200 bg-zinc-50" /></SportsCategoryFrame>
  );
}

export default function SourceCategoryPage({ params }: PageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <SourceCategoryContent params={params} />
    </Suspense>
  );
}
