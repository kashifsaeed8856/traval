import type { Metadata } from "next";
import Image from "next/image";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: "Football Jerseys",
  description: "Browse football shirts and club jerseys, including AC Milan, Al Nassr, and international teams.",
  alternates: { canonical: "/football" },
};

const footballProducts = [
  { name: "AC Milan Away Shirt 2024-2025", image: "/images/AC-Milan-Away-1.webp", alt: "AC Milan away shirt 2024-2025" },
  { name: "AC Milan Away Shirt 2025-26", image: "/images/AC-Milan-Away-2.webp", alt: "AC Milan away shirt 2025-26" },
  { name: "AC Milan Home Jersey 2025-26", image: "/images/AC-Milan-Away-3.webp", alt: "AC Milan home jersey 2025-26" },
  { name: "Al Hilal SFC Football Shirt 2024-25", image: "/images/AC-Milan-Away-4.webp", alt: "Al Hilal SFC football shirt 2024-25" },
  { name: "Al Ittihad FC Football Jersey 2024-25", image: "/images/AC-Milan-Away-5.webp", alt: "Al Ittihad FC football jersey 2024-25" },
  { name: "Al Nassr Away Jersey 2025-26", image: "/images/AC-Milan-Away-6.webp", alt: "Al Nassr away jersey 2025-26" },
  { name: "Al Nassr 2025-26 Jersey – Ronaldo", image: "/images/AC-Milan-Away-7.webp", alt: "Al Nassr jersey 2025-26" },
  { name: "Al-Nassr Third Shirt 2023-24", image: "/images/AC-Milan-Away-8.webp", alt: "Al-Nassr third shirt 2023-24" },
  { name: "Al-Nassr Third Shirt 2025-26", image: "/images/AC-Milan-Away-9.webp", alt: "Al-Nassr third shirt 2025-26" },
] as const;

const footballRelated = [
  { name: "Barcelona Home Shirt 2024-25", image: "/images/FC-Barcelona-2024-1.webp", alt: "Barcelona home shirt 2024-25" },
  { name: "Arsenal Football Jersey 2025-26", image: "/images/FC-Barcelona-2024-2.webp", alt: "Arsenal football jersey 2025-26" },
  { name: "Argentina Home Shirt 2024-25", image: "/images/FC-Barcelona-2024-3.webp", alt: "Argentina home shirt 2024-25" },
  { name: "Argentina 2022 World Cup Away Jersey", image: "/images/FC-Barcelona-2024-4.webp", alt: "Argentina 2022 World Cup away jersey" },
  { name: "Al Ittihad FC Football Jersey 2024-25", image: "/images/FC-Barcelona-2024-5.webp", alt: "Al Ittihad FC football jersey 2024-25" },
  { name: "AC Milan Home Jersey 2025-26", image: "/images/FC-Barcelona-2024-6.webp", alt: "AC Milan home jersey 2025-26" },
] as const;

export default function FootballPage() {
  return (
    <SportsCategoryFrame
      title="Football"
      relatedContent={footballRelated.map((product) => (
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
          {footballProducts.map((product) => (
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
