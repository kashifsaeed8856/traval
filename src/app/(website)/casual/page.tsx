import type { Metadata } from "next";
import Image from "next/image";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: "Casual Sportswear",
  description: "Shop casual T-shirts, hoodies, and sportswear from the Salman Sports collection.",
  alternates: { canonical: "/casual" },
};

const casualProducts = [
  { name: "Absolutely Not PTI Shirt – Imran Khan", image: "/images/Absolutely-Not-1.webp", alt: "Absolutely Not PTI shirt featuring Imran Khan" },
  { name: "Behind You Skipper T-Shirt – Imran Khan", image: "/images/Absolutely-Not-2.webp", alt: "Behind You Skipper Imran Khan T-shirt" },
  { name: "Blackpink Hoodie", image: "/images/Absolutely-Not-3.webp", alt: "Blackpink hoodie" },
  { name: "Cornered Tiger T-Shirt – Imran Khan", image: "/images/Absolutely-Not-4.webp", alt: "Cornered Tiger Imran Khan T-shirt" },
  { name: "Fantastic Four T-Shirt", image: "/images/Absolutely-Not-5.webp", alt: "Fantastic Four T-shirt" },
  { name: "Friends T-Shirt", image: "/images/Absolutely-Not-6.webp", alt: "Friends T-shirt" },
  { name: "Grounding Rafales T-Shirt J-10C x PL-15E", image: "/images/Absolutely-Not-7.webp", alt: "Grounding Rafales J-10C and PL-15E T-shirt" },
  { name: "Imran Khan Absolutely Not T-Shirt", image: "/images/Absolutely-Not-8.webp", alt: "Imran Khan Absolutely Not T-shirt" },
  { name: "Love Respect Support for Imran Khan T-Shirt", image: "/images/Absolutely-Not-9.webp", alt: "Love Respect Support for Imran Khan T-shirt" },
] as const;

const casualRelated = [
  { name: "Canada 2026 FIFA World Cup Jersey", image: "/images/Canada-2026-FIFA-1.webp", alt: "Canada 2026 FIFA World Cup jersey" },
  { name: "Brazil 2026 FIFA World Cup Jersey", image: "/images/Canada-2026-FIFA-2.webp", alt: "Brazil 2026 FIFA World Cup jersey" },
  { name: "Belgium 2026 World Cup Away Jersey", image: "/images/Canada-2026-FIFA-3.webp", alt: "Belgium 2026 World Cup away jersey" },
  { name: "Pakistan T20 World Cup Shirt 2026", image: "/images/Canada-2026-FIFA-4.png", alt: "Pakistan T20 World Cup shirt 2026" },
  { name: "Imran Khan Absolutely Not T-Shirt", image: "/images/Canada-2026-FIFA-5.webp", alt: "Imran Khan Absolutely Not T-shirt" },
  { name: "Blackpink Hoodie", image: "/images/Canada-2026-FIFA-6.webp", alt: "Blackpink hoodie" },
] as const;

export default function CasualPage() {
  return (
    <SportsCategoryFrame
      title="Casual"
      relatedContent={casualRelated.map((product) => (
        <article key={product.name} className="min-w-0 text-center">
          <div className="relative aspect-square overflow-hidden bg-white">
            <Image src={product.image} alt={product.alt} fill sizes="100px" className="scale-[1.2] object-contain p-0.5" />
          </div>
          <p className="mt-2 text-[12px] font-semibold leading-4 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{product.name}</p>
        </article>
      ))}
    >
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 text-[11px] text-zinc-600">
          <p>Showing 1–9 of 9 results</p>
          <label className="flex items-center gap-2">
            <span className="sr-only">Sort products</span>
            <select defaultValue="default" className="min-h-9 min-w-[180px] border-0 bg-transparent pr-7 text-[11px] text-zinc-700 outline-none focus-visible:ring-2 focus-visible:ring-red-600">
              <option value="default">Default sorting</option>
              <option value="popularity">Sort by popularity</option>
              <option value="latest">Sort by latest</option>
              <option value="low-high">Sort by price: low to high</option>
              <option value="high-low">Sort by price: high to low</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:gap-x-6">
          {casualProducts.map((product) => (
            <article key={product.name} className="min-w-0 text-center">
              <div className="relative aspect-[4/5] overflow-hidden bg-white">
                <Image src={product.image} alt={product.alt} fill sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 22vw" className="scale-110 object-contain p-0.5" />
              </div>
              <h2 className="mt-3 text-[12px] font-medium leading-[1.45] text-zinc-900 sm:text-sm">{product.name}</h2>
            </article>
          ))}
        </div>
      </div>
    </SportsCategoryFrame>
  );
}
