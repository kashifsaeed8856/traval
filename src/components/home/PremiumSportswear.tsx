import { ProductCard } from "@/components/products/ProductCard";
import { premiumProducts } from "@/lib/home-products";

export function PremiumSportswear() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="mb-7 text-center text-[30px] font-semibold leading-[39px] text-[#242424] sm:mb-9" style={{ fontFamily: "Montserrat, sans-serif" }}>
          Premium Sportswear
        </h2>
        <div className="grid auto-rows-fr grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-10">
          {premiumProducts.map((product) => <ProductCard key={product.slug} product={product} alignActions />)}
        </div>
      </div>
    </section>
  );
}
