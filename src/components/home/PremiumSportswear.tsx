import Image from "next/image";
import Link from "next/link";
import { premiumProducts } from "@/lib/home-products";

export function PremiumSportswear() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <h2 className="mb-7 text-center text-[30px] font-semibold leading-[39px] text-[#242424] sm:mb-9" style={{ fontFamily: "Montserrat, sans-serif" }}>
          Premium Sportswear
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-10">
          {premiumProducts.map((product) => (
            <Link key={product.slug} href={`/products/${product.slug}`} className="group block min-w-0 text-center">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 16vw"
                  className="object-contain"
                />
              </div>
              <span className="mt-3 block text-center text-[14px] font-semibold leading-[18px] text-[#242424] transition-colors group-hover:text-red-600 sm:mt-4" style={{ fontFamily: "Montserrat, sans-serif" }}>
                {product.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
