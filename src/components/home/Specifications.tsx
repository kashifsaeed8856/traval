import Image from "next/image";
import Link from "next/link";
import { homeProducts, premiumProducts } from "@/lib/home-products";
import { Price } from "@/components/products/Price";

const specifications = [
  { title: "Dri-Fit Fabric", text: "Breathable fabric for long-lasting performance whole day" },
  { title: "Customization", text: "We can make the product what ever you imagine" },
  { title: "Export", text: "We are exporting sports uniform worldwide" },
  { title: "Quality", text: "Most Premium quality for professional sports" },
  { title: "Quick Delivery", text: "Large team and equipment to ensure quick deliveries" },
  { title: "Sampling", text: "Get your sample before placing your bulk orders" },
];

export function Specifications() {
  const featuredProduct = homeProducts.find((product) => product.slug === "pakistan-asia-cup-cricket-shirt-2025") ?? premiumProducts[0];

  return (
    <section className="bg-[#fafafa] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 lg:px-10">
        <div>
          <h2 className="mb-10 text-3xl font-semibold uppercase leading-tight tracking-[-0.02em] text-[#242424] sm:mb-12" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Specifications
          </h2>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
            {specifications.map((item) => (
              <article key={item.title}>
                <h3 className="text-xl font-semibold leading-7 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{item.title}</h3>
                <p className="mt-1 text-[15px] leading-6 text-[#666]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="border-t border-[#d1d5db] pt-6 sm:pt-8 lg:border-l lg:border-t-0 lg:py-0 lg:pl-8">
          <div className="overflow-hidden bg-white text-center shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
            <Link href={`/product/${featuredProduct.slug}`} aria-label={`View ${featuredProduct.name}`} className="relative mx-auto block aspect-[4/4.3] w-full max-w-[240px]">
              <Image src={featuredProduct.image} alt={featuredProduct.imageAlt} fill sizes="(max-width: 1023px) 55vw, 220px" className="object-contain p-3" />
            </Link>
            <div className="px-4 pb-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-red-600">Featured jersey</p>
              <h3 className="mt-2 text-base font-semibold leading-5 text-[#242424]">{featuredProduct.name}</h3>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">Available now</p>
              <Price product={featuredProduct} className="mt-1 block text-lg font-semibold text-red-600" />
              <Link href={`/product/${featuredProduct.slug}`} className="mt-4 flex min-h-12 w-full items-center justify-center rounded-md bg-red-600 px-4 text-sm font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">Purchase Now</Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
