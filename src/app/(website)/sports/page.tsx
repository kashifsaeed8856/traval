import type { Metadata } from "next";
import { CatalogListing } from "@/components/products/CatalogListing";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogProducts, getRelatedCatalogProducts } from "@/lib/home-products";
import { categoryMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = categoryMetadata("Sports Equipment", "/product-category/sports-equipment", catalogProducts.filter((product) => product.categorySlugs?.includes("sports-equipment")).length);

export default function SportsPage() {
  const products = catalogProducts.filter((product) => product.categorySlugs?.includes("sports-equipment"));

  return (
    <SportsCategoryFrame title="Sports Equipment">
      <div id="sports-products" className="min-w-0">
        <CatalogListing products={products} categorySlug="sports-equipment" relatedProducts={getRelatedCatalogProducts("sports-equipment")} />
      </div>
    </SportsCategoryFrame>
  );
}
