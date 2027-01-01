import type { Metadata } from "next";
import { CatalogListing } from "@/components/products/CatalogListing";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogProducts, getRelatedCatalogProducts } from "@/lib/home-products";
import { categoryMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = categoryMetadata("Casual Sportswear", "/product-category/casual", catalogProducts.filter((product) => product.categorySlugs?.includes("casual")).length);

export default function CasualPage() {
  const products = catalogProducts.filter((product) => product.categorySlugs?.includes("casual"));

  return (
    <SportsCategoryFrame title="Casual">
      <CatalogListing products={products} categorySlug="casual" relatedProducts={getRelatedCatalogProducts("casual")} />
    </SportsCategoryFrame>
  );
}
