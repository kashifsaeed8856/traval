import type { HomeProduct } from "@/lib/home-products";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductGrid({ products, columns = 4 }: { products: HomeProduct[]; columns?: 4 | 6 }) {
  return (
    <div className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:gap-x-6 lg:gap-y-10 ${columns === 6 ? "sm:grid-cols-3 lg:grid-cols-6" : "lg:grid-cols-4"}`}>
      {products.map((product) => <ProductCard key={product.slug} product={product} />)}
    </div>
  );
}
