import type { HomeProduct } from "@/lib/home-products";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductGrid({ products, columns = 4 }: { products: HomeProduct[]; columns?: 3 | 4 | 6 }) {
  const imageSizes = columns === 3
    ? "(max-width: 639px) 46vw, (max-width: 1023px) 32vw, 30vw"
    : columns === 6
      ? "(max-width: 639px) 46vw, (max-width: 1023px) 32vw, 18vw"
      : "(max-width: 639px) 46vw, (max-width: 1023px) 32vw, 24vw";

  return (
    <div className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:gap-x-6 lg:gap-y-10 ${columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : columns === 6 ? "sm:grid-cols-3 lg:grid-cols-6" : "lg:grid-cols-4"}`}>
      {products.map((product) => <ProductCard key={product.slug} product={product} imageSizes={imageSizes} />)}
    </div>
  );
}
