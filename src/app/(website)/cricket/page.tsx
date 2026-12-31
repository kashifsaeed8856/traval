import type { Metadata } from "next";
import Image from "next/image";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: "Cricket Jerseys",
  description: "Browse cricket and Big Bash League shirts, World Cup jerseys, and international teamwear.",
  alternates: { canonical: "/cricket" },
};

const cricketProducts = [
  { name: "Adelaide Strikers 2024-25 BBL Shirt", image: "/images/Adelaide-Strikers-1.webp", alt: "Adelaide Strikers 2024-25 BBL shirt" },
  { name: "Afghanistan 2024 T20 World Cup Shirt", image: "/images/Adelaide-Strikers-2.webp", alt: "Afghanistan 2024 T20 World Cup shirt" },
  { name: "Afghanistan Champions Trophy Shirt 2025", image: "/images/Adelaide-Strikers-3.webp", alt: "Afghanistan Champions Trophy shirt 2025" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/Adelaide-Strikers-4.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Australia Cricket World Cup 2023 Jersey", image: "/images/Adelaide-Strikers-5.webp", alt: "Australia Cricket World Cup 2023 jersey" },
  { name: "Australia T20 World Cup Shirt 2024", image: "/images/Adelaide-Strikers-6.webp", alt: "Australia T20 World Cup shirt 2024" },
  { name: "Birmingham Phoenix 2024 Shirt", image: "/images/Adelaide-Strikers-7.webp", alt: "Birmingham Phoenix 2024 shirt" },
  { name: "Brisbane Heat 2024-25 BBL Shirt", image: "/images/Adelaide-Strikers-8.webp", alt: "Brisbane Heat 2024-25 BBL shirt" },
  { name: "Brisbane Heat 2025-26 BBL Shirt", image: "/images/Adelaide-Strikers-9.webp", alt: "Brisbane Heat 2025-26 BBL shirt" },
] as const;

const relatedSetOne = [
  { name: "Adelaide Strikers 2024-25 BBL Shirt", image: "/images/England-ODI-Shirt-20-1.avif", alt: "Adelaide Strikers 2024-25 BBL shirt" },
  { name: "Afghanistan 2024 T20 World Cup Shirt", image: "/images/England-ODI-Shirt-20-2.webp", alt: "Afghanistan 2024 T20 World Cup shirt" },
  { name: "Afghanistan Champions Trophy Shirt 2025", image: "/images/England-ODI-Shirt-20-3.webp", alt: "Afghanistan Champions Trophy shirt 2025" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/England-ODI-Shirt-20-4.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Australia Cricket World Cup 2023 Jersey", image: "/images/England-ODI-Shirt-20-5.webp", alt: "Australia Cricket World Cup 2023 jersey" },
  { name: "Australia T20 World Cup Shirt 2024", image: "/images/England-ODI-Shirt-20-6.webp", alt: "Australia T20 World Cup shirt 2024" },
  { name: "Birmingham Phoenix 2024 Shirt", image: "/images/England-ODI-Shirt-20-7.webp", alt: "Birmingham Phoenix 2024 shirt" },
  { name: "Brisbane Heat 2024-25 BBL Shirt", image: "/images/England-ODI-Shirt-20-8.webp", alt: "Brisbane Heat 2024-25 BBL shirt" },
  { name: "Brisbane Heat 2025-26 BBL Shirt", image: "/images/England-ODI-Shirt-20-9.webp", alt: "Brisbane Heat 2025-26 BBL shirt" },
] as const;

const relatedSetTwo = [
  { name: "England ODI Cricket Jersey 2024-25", image: "/images/England-ODI-Shirt-202-1.avif", alt: "England ODI cricket jersey 2024-25" },
  { name: "Australia T20 World Cup Shirt 2024", image: "/images/England-ODI-Shirt-202-2.webp", alt: "Australia T20 World Cup shirt 2024" },
  { name: "England Champions Trophy Shirt 2025", image: "/images/England-ODI-Shirt-202-3.webp", alt: "England Champions Trophy shirt 2025" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/England-ODI-Shirt-202-4.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Melbourne Renegades 2024-25 BBL Shirt", image: "/images/England-ODI-Shirt-202-5.webp", alt: "Melbourne Renegades 2024-25 BBL shirt" },
  { name: "Chennai Super Kings 2025 Jersey – CSK", image: "/images/England-ODI-Shirt-202-6.webp", alt: "Chennai Super Kings 2025 jersey" },
] as const;

function RelatedTiles({ products }: { products: readonly { name: string; image: string; alt: string }[] }) {
  return <div className="grid grid-cols-2 gap-3">{products.map((product) => (
    <article key={product.image} className="min-w-0 text-center">
      <div className="relative aspect-square overflow-hidden bg-white">
        <Image src={product.image} alt={product.alt} fill sizes="100px" className="scale-[1.2] object-contain p-0.5" />
      </div>
      <p className="mt-2 text-[12px] font-semibold leading-4 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{product.name}</p>
    </article>
  ))}</div>;
}

export default function CricketPage() {
  return (
    <SportsCategoryFrame
      title="Cricket"
      relatedContent={
        <>
          <RelatedTiles products={relatedSetOne} />
          <h3 className="mb-4 mt-7 whitespace-nowrap text-[24px] font-semibold leading-[31px] text-[#242424]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif' }}>Related products</h3>
          <RelatedTiles products={relatedSetTwo} />
        </>
      }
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
          {cricketProducts.map((product) => (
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
