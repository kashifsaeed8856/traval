import type { Metadata } from "next";
import { CatalogListing } from "@/components/products/CatalogListing";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogProducts, getRelatedCatalogProducts } from "@/lib/home-products";
import { categoryMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = categoryMetadata("Football Jerseys", "/product-category/football", catalogProducts.filter((product) => product.categorySlugs?.includes("football")).length);

export default function FootballPage() {
  const products = catalogProducts.filter((product) => product.categorySlugs?.includes("football"));

  return (
    <SportsCategoryFrame title="Football">
      <CatalogListing products={products} categorySlug="football" relatedProducts={getRelatedCatalogProducts("football")} />
    </SportsCategoryFrame>
  );
}
