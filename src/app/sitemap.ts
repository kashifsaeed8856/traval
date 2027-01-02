import type { MetadataRoute } from "next";
import { canonicalSiteUrl as siteUrl } from "@/lib/site-seo";
import importedCategories from "@/lib/imported-categories.json";
import { catalogCategories } from "@/lib/catalog-categories";
import { homeProducts } from "@/lib/home-products";

type SourceCategory = { slug: string; parentId: number };
const categories = importedCategories as { id: number; slug: string; parentId: number }[];
const categoriesById = new Map<number, SourceCategory>(categories.map(({ id, slug, parentId }) => [id, { slug, parentId }]));

function sourcePath(category: { slug: string; parentId: number }): string {
  const parent = categoriesById.get(category.parentId);
  return parent ? `${sourcePath(parent)}/${category.slug}` : category.slug;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryPaths = new Set<string>();

  for (const group of Object.values(catalogCategories)) {
    for (const category of group) categoryPaths.add(category.slug);
  }
  for (const category of categories) {
    const path = sourcePath(category);
    if (path !== "customized") categoryPaths.add(path);
  }

  const landingPaths = ["/", "/sportswear", "/custom-kits/", "/teams", "/privacy-policy/", "/terms-conditions/", "/return-refund-policy/", "/faqs/", "/contact-us/"];
  const categoryEntries = [...categoryPaths].map((path) => ({
    url: `${siteUrl}/product-category/${path.split("/").map(encodeURIComponent).join("/")}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  const productEntries = homeProducts.map((product) => ({
    url: `${siteUrl}/product/${encodeURIComponent(product.slug)}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
    images: product.image ? [product.image] : undefined,
  }));

  return [
    ...landingPaths.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.6 })),
    ...categoryEntries,
    ...productEntries,
  ];
}
