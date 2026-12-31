import type { Metadata } from "next";
import Image from "next/image";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: "Sports Equipment",
  description: "Shop cricket bats, batting gloves, helmets, pads, and kit bags from Salman Sports.",
  alternates: { canonical: "/sports" },
};

const products = [
  { name: "Beat 11.0 – English Willow Cricket Bat", image: "/images/Beat 11.0 – English Willow Cricket Bat.webp", alt: "Beat 11.0 English willow cricket bat" },
  { name: "Beat 12.0 – English Willow Cricket Bat", image: "/images/Beat 12.0 – English Willow Cricket Bat.webp", alt: "Beat 12.0 English willow cricket bat" },
  { name: "Beat 13.0 – English Willow Cricket Bat", image: "/images/Beat 13.0 – English Willow Cricket Bat.webp", alt: "Beat 13.0 English willow cricket bat" },
  { name: "Core 9 Batting Gloves", image: "/images/Core 9 Batting Gloves.webp", alt: "Core 9 white batting gloves" },
  { name: "Duffel Kit Bag", image: "/images/Duffel Kit Bag.webp", alt: "Black and blue cricket duffel kit bag" },
  { name: "HS 2 Star – Batting Pads", image: "/images/HS 2 Star – Batting Pads.webp", alt: "HS 2 Star white batting pads" },
  { name: "HS 2 Star – English Willow Cricket Bat", image: "/images/HS 2 Star – English Willow Cricket Bat.webp", alt: "HS 2 Star English willow cricket bat" },
  { name: "HS 2 Star Batting Gloves", image: "/images/Core 9 Batting Gloves.webp", alt: "White cricket batting gloves" },
  { name: "HS 3 Star Batting Gloves", image: "/images/HS 3 Star Batting Gloves.webp", alt: "HS 3 Star blue and white batting gloves" },
] as const;

function ProductTile({ name, image, alt }: { name: string; image: string; alt: string }) {
  return (
    <article className="min-w-0 text-center">
      <div className="relative aspect-[4/5] overflow-hidden bg-white">
        <Image src={image} alt={alt} fill sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 22vw" className="scale-110 object-contain p-0.5" />
      </div>
      <h2 className="mt-3 text-[12px] font-medium leading-[1.45] text-zinc-900 sm:text-sm">{name}</h2>
    </article>
  );
}

export default function SportsPage() {
  return (
    <SportsCategoryFrame title="Sports Equipment">
      <div id="sports-products" className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 text-[11px] text-zinc-600">
          <p>Showing 1–9 of 27 results</p>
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
          {products.map((product) => <ProductTile key={product.name} {...product} />)}
        </div>
      </div>
    </SportsCategoryFrame>
  );
}
