import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogCategoryPage } from "@/components/shared/CatalogCategoryPage";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogCategories, getCatalogCategory } from "@/lib/catalog-categories";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return catalogCategories.casual.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const selected = getCatalogCategory("casual", category);
  const title = category === "pti-merchandise" ? "PTI Merchandise" : selected?.label ?? "Casual";
  const descriptions: Record<string, string> = {
    "pti-merchandise": "Shop PTI and Imran Khan T-shirts, flags, and casual merchandise from Salman Sports.",
    men: "Browse men's casual T-shirts, hoodies, and everyday sportswear from Salman Sports.",
    women: "Shop women's T-shirts, hoodies, tracksuits, and casual sportswear from Salman Sports.",
  };
  return {
    title,
    description: descriptions[category] ?? `Browse casual apparel and sportswear from Salman Sports.`,
    alternates: { canonical: `/casual/${category}` },
  };
}

const ptiProducts = [
  { name: "Absolutely Not PTI Shirt – Imran Khan", image: "/images/Absolutely-Not-T-Shirt-1.webp", alt: "Absolutely Not PTI shirt featuring Imran Khan" },
  { name: "All Will Be Well Imran Khan T-Shirt", image: "/images/Absolutely-Not-T-Shirt-2.webp", alt: "All Will Be Well Imran Khan T-shirt" },
  { name: "Behind You Skipper T-Shirt – Imran Khan", image: "/images/Absolutely-Not-T-Shirt-3.webp", alt: "Behind You Skipper Imran Khan T-shirt" },
  { name: "Cornered Tiger T-Shirt – Imran Khan 1992", image: "/images/Absolutely-Not-T-Shirt-4.webp", alt: "Cornered Tiger Imran Khan 1992 T-shirt" },
  { name: "Imran Khan Absolutely Not T-Shirt", image: "/images/Absolutely-Not-T-Shirt-5.webp", alt: "Imran Khan Absolutely Not T-shirt" },
  { name: "Love Respect Support for Imran Khan T-Shirt", image: "/images/Absolutely-Not-T-Shirt-6.webp", alt: "Love Respect Support for Imran Khan T-shirt" },
  { name: "Prisoner No. 804 – Imran Khan T-Shirt", image: "/images/Absolutely-Not-T-Shirt-7.webp", alt: "Prisoner No. 804 Imran Khan T-shirt" },
  { name: "PTI Flags", image: "/images/Absolutely-Not-T-Shirt-8.webp", alt: "PTI flags" },
  { name: "PTI Kurta – Imran Khan", image: "/images/Absolutely-Not-T-Shirt-9.webp", alt: "PTI kurta featuring Imran Khan" },
] as const;

const ptiRelated = [
  { name: "Brazil 2026 World Cup Away Jersey", image: "/images/Brazil-2026-World-1.webp", alt: "Brazil 2026 World Cup away jersey" },
  { name: "Brazil 2026 FIFA World Cup Jersey", image: "/images/Brazil-2026-World-2.webp", alt: "Brazil 2026 FIFA World Cup jersey" },
  { name: "Belgium 2026 World Cup Away Jersey", image: "/images/Brazil-2026-World-3.webp", alt: "Belgium 2026 World Cup away jersey" },
  { name: "Qaidi No. 804 – Imran Khan T-Shirt", image: "/images/Brazil-2026-World-4.webp", alt: "Qaidi No. 804 Imran Khan T-shirt" },
  { name: "Grounding Rafales T-Shirt J-10C x PL-15E", image: "/images/Brazil-2026-World-5.webp", alt: "Grounding Rafales J-10C and PL-15E T-shirt" },
  { name: "Puma Black Cap", image: "/images/Brazil-2026-World-6.webp", alt: "Black Puma cap" },
] as const;

const menProducts = [
  { name: "Absolutely Not PTI Shirt – Imran Khan", image: "/images/Absolutely-Not-T-Shirt-ss1.webp", alt: "Absolutely Not PTI shirt featuring Imran Khan" },
  { name: "Behind You Skipper T-Shirt – Imran Khan", image: "/images/Absolutely-Not-T-Shirt-ss2.webp", alt: "Behind You Skipper Imran Khan T-shirt" },
  { name: "Blackpink Hoodie", image: "/images/Absolutely-Not-T-Shirt-ss3.webp", alt: "Blackpink hoodie" },
  { name: "Cornered Tiger T-Shirt – Imran Khan 1992", image: "/images/Absolutely-Not-T-Shirt-ss4.webp", alt: "Cornered Tiger Imran Khan 1992 T-shirt" },
  { name: "Fantastic Four T-Shirt", image: "/images/Absolutely-Not-T-Shirt-ss5.webp", alt: "Fantastic Four T-shirt" },
  { name: "Friends T-Shirt", image: "/images/Absolutely-Not-T-Shirt-ss6.webp", alt: "Friends T-shirt" },
  { name: "Grounding Rafales T-Shirt J-10C x PL-15E", image: "/images/Absolutely-Not-T-Shirt-ss7.webp", alt: "Grounding Rafales J-10C and PL-15E T-shirt" },
  { name: "Imran Khan Absolutely Not T-Shirt", image: "/images/Absolutely-Not-T-Shirt-ss8.webp", alt: "Imran Khan Absolutely Not T-shirt" },
  { name: "Love Respect Support for Imran Khan T-Shirt", image: "/images/Absolutely-Not-T-Shirt-ss9.webp", alt: "Love Respect Support for Imran Khan T-shirt" },
] as const;

const menRelated = [
  { name: "Brazil 2026 FIFA World Cup Jersey", image: "/images/Brazil-2026-FIFA-World-1.webp", alt: "Brazil 2026 FIFA World Cup jersey" },
  { name: "PTI Maflar", image: "/images/Brazil-2026-FIFA-World-2.webp", alt: "PTI scarf" },
  { name: "Palestine T-shirt", image: "/images/Brazil-2026-FIFA-World-3.webp", alt: "Palestine T-shirt" },
  { name: "Palestine Hoodie", image: "/images/Brazil-2026-FIFA-World-4.webp", alt: "Palestine hoodie" },
  { name: "Fantastic Four T-Shirt", image: "/images/Brazil-2026-FIFA-World-5.webp", alt: "Fantastic Four T-shirt" },
  { name: "PTI Flags", image: "/images/Brazil-2026-FIFA-World-6.webp", alt: "PTI flags" },
] as const;

const womenProducts = [
  { name: "Blackpink Hoodie", image: "/images/Bkack-Pink-Hoodie-1.webp", alt: "Blackpink hoodie" },
  { name: "Fantastic Four T-Shirt", image: "/images/Bkack-Pink-Hoodie-2.webp", alt: "Fantastic Four T-shirt" },
  { name: "Friends T-Shirt", image: "/images/Bkack-Pink-Hoodie-3.webp", alt: "Friends T-shirt" },
  { name: "Girls Shorts & T-Shirt – Puma", image: "/images/Bkack-Pink-Hoodie-4.webp", alt: "Puma girls shorts and T-shirt set" },
  { name: "Girls T-Shirt & Shorts Set", image: "/images/Bkack-Pink-Hoodie-5.webp", alt: "Girls T-shirt and shorts set" },
  { name: "Grounding Rafales T-Shirt J-10C x PL-15E", image: "/images/Bkack-Pink-Hoodie-6.webp", alt: "Grounding Rafales J-10C and PL-15E T-shirt" },
  { name: "Ladies Night Dress – Pajama Set", image: "/images/Bkack-Pink-Hoodie-7.webp", alt: "Ladies night dress pajama set" },
  { name: "Money Heist Hoodie", image: "/images/Bkack-Pink-Hoodie-8.webp", alt: "Money Heist hoodie" },
  { name: "Orange Tracksuit – Women", image: "/images/Bkack-Pink-Hoodie-9.webp", alt: "Orange women's tracksuit" },
] as const;

const womenRelated = [
  { name: "Women Shorts & T-shirt", image: "/images/Women-Shorts-T-shirt-1.webp", alt: "Women's shorts and T-shirt" },
  { name: "Girls T-Shirt & Shorts Set", image: "/images/Women-Shorts-T-shirt-2.webp", alt: "Girls T-shirt and shorts set" },
  { name: "Palestine Hoodie", image: "/images/Women-Shorts-T-shirt-3.webp", alt: "Palestine hoodie" },
  { name: "Money Heist Hoodie", image: "/images/Women-Shorts-T-shirt-4.webp", alt: "Money Heist hoodie" },
  { name: "Grizzlies Ja Morant Jersey – NBA Basketball", image: "/images/Women-Shorts-T-shirt-5.webp", alt: "Grizzlies Ja Morant NBA basketball jersey" },
  { name: "Boston Celtics Jersey – NBA Basketball", image: "/images/Women-Shorts-T-shirt-6.webp", alt: "Boston Celtics NBA basketball jersey" },
] as const;

async function CasualCategoryContent({ params }: PageProps) {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("casual", category);
  if (!selectedCategory) notFound();

  if (category !== "pti-merchandise" && category !== "men" && category !== "women") {
    return <CatalogCategoryPage category={selectedCategory.label} section="Casual" sectionHref="/casual" />;
  }

  const products = category === "pti-merchandise" ? ptiProducts : category === "men" ? menProducts : womenProducts;
  const relatedProducts = category === "pti-merchandise" ? ptiRelated : category === "men" ? menRelated : womenRelated;
  const title = category === "pti-merchandise" ? "PTI Merchandise" : selectedCategory.label;

  return (
    <SportsCategoryFrame
      title={title}
      relatedContent={relatedProducts.map((product) => (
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
          <p>Showing 1–{products.length} of {products.length} results</p>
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
          {products.map((product) => (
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

export default function CasualCategoryRoute({ params }: PageProps) {
  return (
    <Suspense fallback={<SportsCategoryFrame title="Casual" />}>
      <CasualCategoryContent params={params} />
    </Suspense>
  );
}
