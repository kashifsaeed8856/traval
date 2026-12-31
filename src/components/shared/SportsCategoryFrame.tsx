import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const categories = [
  ["FIFA WC Jerseys", "fifa-wc-jerseys"],
  ["Hot Products (Featured)", "hot-products-featured"],
  ["Hot Products (New)", "hot-products-new"],
  ["Hot Products (On sale)", "hot-products-on-sale"],
  ["Football", "football"],
  ["Hoodies", "hoodies"],
  ["IPL Jerseys", "ipl-jerseys"],
  ["Men", "men"],
  ["PSL Jerseys", "psl-jerseys"],
  ["PTI Merchandise", "pti-merchandise"],
  ["Sports Equipment", "sports-equipment"],
  ["Hard Ball Bats", "hard-ball-bats"],
  ["Keeping Gloves", "keeping-gloves"],
  ["Kit Bags", "kit-bags"],
  ["Batting Gloves", "batting-gloves"],
  ["Batting Helmet", "batting-helmet"],
  ["Batting Pads", "batting-pads"],
  ["T-Shirts", "t-shirts"],
  ["The Hundred", "the-hundred"],
  ["Women", "women"],
  ["Esports", "esports"],
  ["Basketball", "basketball"],
  ["Big Bash League", "big-bash-league"],
  ["Casual", "casual"],
  ["Champions Trophy", "champions-trophy"],
  ["Collection", "collection"],
  ["Cricket", "cricket"],
  ["Customized", "customized"],
  ["Accessories", "accessories"],
  ["Best Seller", "best-seller"],
  ["Baseball", "baseball"],
] as const;

const localSportsSlugs = new Set(["batting-gloves", "batting-helmet", "batting-pads", "hard-ball-bats", "keeping-gloves", "kit-bags"]);
const localSportswearSlugs = new Set(["cricket", "psl-jerseys", "ipl-jerseys", "big-bash-league", "basketball", "baseball", "esports", "champions-trophy", "fifa-wc-jerseys"]);
const localCasualSlugs = new Set(["pti-merchandise", "men", "women"]);

const relatedProducts = [
  { name: "HS T20 Batting Gloves", image: "/images/HS-T20-Batting-Gloves-300x360.webp", alt: "HS T20 batting gloves" },
  { name: "VXI Limited Edition Football", image: "/images/VXI-Limited-Edition-Football.webp", alt: "VXI limited edition football" },
  { name: "HS 41 – English Willow Bat – Babar Azam Edition", image: "/images/b1.webp", alt: "HS 41 English willow cricket bat, Babar Azam edition" },
  { name: "HS 96 – English Willow Cricket Bat", image: "/images/b2.webp", alt: "HS 96 English willow cricket bat" },
  { name: "Y10K Batting Pads", image: "/images/b3.webp", alt: "Y10K white and purple batting pads" },
  { name: "HS 2 Star Batting Gloves", image: "/images/b4.webp", alt: "HS 2 Star white and pink batting gloves" },
] as const;

export function SportsCategoryFrame({ title, children, relatedContent }: { title: ReactNode; children?: ReactNode; relatedContent?: ReactNode }) {
  return (
    <main>
      <section aria-labelledby="sports-category-title" className="flex min-h-[148px] items-center justify-center bg-[#111] px-5 py-8 sm:min-h-[184px]">
        <h1 id="sports-category-title" className="text-center text-3xl font-semibold tracking-[0.01em] text-white sm:text-4xl">{title}</h1>
      </section>

      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-10 nav:w-[80vw] nav:max-w-none nav:px-5">
        <aside className="min-w-0">
          <section aria-labelledby="categories-heading">
            <h2 id="categories-heading" className="mb-4 text-sm font-semibold uppercase tracking-[0.08em] text-zinc-900">Categories</h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-[11px] leading-4 text-zinc-700 sm:grid-cols-3 lg:grid-cols-1 lg:gap-y-[7px]">
              {categories.map(([label, slug]) => (
                <li key={slug}>
                  {slug === "sports-equipment" || slug === "football" || localSportswearSlugs.has(slug) || slug === "casual" || localSportsSlugs.has(slug) || localCasualSlugs.has(slug) ? (
                    <Link href={slug === "sports-equipment" ? "/sports" : slug === "football" ? "/football" : localSportswearSlugs.has(slug) ? `/sportswear/${slug}` : slug === "casual" ? "/casual" : localCasualSlugs.has(slug) ? `/casual/${slug}` : `/sports/${slug}`} className="transition-colors hover:text-red-600">{label}</Link>
                  ) : (
                    <a href={`https://salmansports.com/product-category/${slug}/`} className="transition-colors hover:text-red-600">{label}</a>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="filters-heading" className="mt-8 border-t border-zinc-200 pt-5">
            <h2 id="filters-heading" className="text-base font-semibold text-zinc-900">Filters</h2>
            <h3 className="mt-4 text-sm font-medium text-zinc-800">Price</h3>
            <div aria-label="Price range Rs 995 to Rs 8499" className="mt-3 px-1">
              <div className="relative h-1 rounded-full bg-zinc-200">
                <div className="absolute inset-x-0 h-1 rounded-full bg-red-600" />
                <span className="absolute -left-1.5 -top-1.5 size-4 rounded-full border border-red-600 bg-white" />
                <span className="absolute -right-1.5 -top-1.5 size-4 rounded-full border border-red-600 bg-white" />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 text-[10px] text-zinc-600">
                <span className="rounded border border-zinc-300 px-2 py-1">Rs 995</span>
                <span className="rounded border border-zinc-300 px-2 py-1">Rs 8,499</span>
              </div>
            </div>
          </section>

          <section aria-labelledby="related-heading" className="mt-8 border-t border-zinc-200 pt-5">
            <h2 id="related-heading" className="mb-4 whitespace-nowrap text-[24px] font-semibold leading-[31px] text-[#242424]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif' }}>Related products</h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-2">
              {relatedContent ?? relatedProducts.map((product) => (
                  <article key={product.name} className="min-w-0 text-center">
                    <div className="relative aspect-square overflow-hidden bg-white">
                      <Image src={product.image} alt={product.alt} fill sizes="100px" className="scale-[1.2] object-contain p-0.5" />
                    </div>
                    <p className="mt-2 text-[12px] font-semibold leading-4 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{product.name}</p>
                  </article>
                ))}
            </div>
          </section>
        </aside>

        <section aria-label={`${title} products`} className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
