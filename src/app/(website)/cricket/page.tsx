import type { Metadata } from "next";
import { CatalogListing } from "@/components/products/CatalogListing";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogProducts, getRelatedCatalogProducts } from "@/lib/home-products";
import { categoryMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = categoryMetadata("Cricket Jerseys", "/product-category/cricket", catalogProducts.filter((product) => product.categorySlugs?.includes("cricket")).length);

export default function CricketPage() {
  const products = catalogProducts.filter((product) => product.categorySlugs?.includes("cricket"));

  return (
    <SportsCategoryFrame title="Cricket">
      <CatalogListing products={products} categorySlug="cricket" relatedProducts={getRelatedCatalogProducts("cricket")} />
    </SportsCategoryFrame>
  );
}
