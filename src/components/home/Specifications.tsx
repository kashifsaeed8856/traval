import Image from "next/image";
import Link from "next/link";
import { premiumProducts } from "@/lib/home-products";

const specifications = [
  { title: "Dri-Fit Fabric", text: "Breathable fabric for long-lasting performance whole day" },
  { title: "Customization", text: "We can make the product what ever you imagine" },
  { title: "Export", text: "We are exporting sports uniform worldwide" },
  { title: "Quality", text: "Most Premium quality for professional sports" },
  { title: "Quick Delivery", text: "Large team and equipment to ensure quick deliveries" },
  { title: "Sampling", text: "Get your sample before placing your bulk orders" },
];

export function Specifications() {
  const featuredProduct = premiumProducts.find((product) => product.slug === "pakistan-cricket-world-cup-jersey-2023")!;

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

        <aside className="flex flex-col items-center border-t border-[#d1d5db] pt-6 text-center sm:pt-8 lg:border-l lg:border-t-0 lg:py-0 lg:pl-8">
          <Link href={`/products/${featuredProduct.slug}`} aria-label={`View ${featuredProduct.name}`} className="relative block aspect-[4/5] w-full max-w-[220px]">
            <Image src={featuredProduct.image} alt={featuredProduct.imageAlt} fill sizes="(max-width: 1023px) 55vw, 220px" className="object-contain" />
          </Link>
          <p className="mt-3 text-base text-[#242424]">Available now</p>
        </aside>
      </div>
    </section>
  );
}
