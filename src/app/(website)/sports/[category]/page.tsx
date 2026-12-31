import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogCategories, getCatalogCategory } from "@/lib/catalog-categories";

type PageProps = { params: Promise<{ category: string }> };

type Product = { name: string; image: string; alt: string };
type RelatedProduct = { name?: string; image: string; alt: string };

export function generateStaticParams() {
  return catalogCategories.sports.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("sports", category);
  const title = selectedCategory?.label ?? "Sports";
  const descriptions: Record<string, string> = {
    "batting-gloves": "Shop cricket batting gloves for protection and grip, including HS Core and Star models.",
    "batting-helmet": "Browse cricket batting helmets, including HS 3 Star and HS 41 Pro models.",
    "batting-pads": "Shop cricket batting pads, including HS 2 Star, HS 41, and Y10K styles.",
    "hard-ball-bats": "Browse English willow cricket bats from Beat, HS, and Icon collections.",
    "keeping-gloves": "Shop wicket-keeping gloves and cricket gear from Salman Sports.",
    "kit-bags": "Browse cricket kit bags for carrying your sports equipment and accessories.",
  };
  return {
    title,
    description: descriptions[category] ?? `Browse ${title} sports equipment and gear from Salman Sports.`,
    alternates: { canonical: `/sports/${category}` },
  };
}

const battingGloves: Product[] = [
  { name: "Core 9 Batting Gloves", image: "/images/Core-1.webp", alt: "Core batting gloves, image 1" },
  { name: "HS 2 Star Batting Gloves", image: "/images/Core-2.webp", alt: "HS 2 Star batting gloves" },
  { name: "HS 3 Star Batting Gloves", image: "/images/Core-3.webp", alt: "HS 3 Star batting gloves" },
  { name: "HS 41 Batting Gloves", image: "/images/Core-4.webp", alt: "HS 41 batting gloves" },
  { name: "HS 5 Star Batting Gloves", image: "/images/Core-5.webp", alt: "HS 5 Star batting gloves" },
  { name: "HS Core 5 Batting Gloves", image: "/images/Core-6.webp", alt: "HS Core 5 batting gloves" },
  { name: "HS Core 7 Batting Gloves", image: "/images/Core-7.webp", alt: "HS Core 7 batting gloves" },
  { name: "HS Spark Batting Gloves", image: "/images/Core-8.webp", alt: "HS Spark batting gloves" },
  { name: "HS T20 Batting Gloves", image: "/images/Core-9.webp", alt: "HS T20 batting gloves" },
];

const battingHelmets: Product[] = [
  { name: "HS 3 Star Batting Helmet", image: "/images/HS-3-Star1.webp", alt: "Black HS 3 Star cricket batting helmet" },
  { name: "HS 41 Pro Batting Helmet", image: "/images/HS-3-Star2.webp", alt: "Black and yellow HS 41 Pro cricket batting helmet" },
];

const battingPads: Product[] = [
  { name: "HS 2 Star – Batting Pads", image: "/images/hase-1.webp", alt: "White HS 2 Star batting pads" },
  { name: "HS 41 – Batting Pads", image: "/images/hase-2.webp", alt: "White and black HS 41 batting pads" },
  { name: "Y10K Batting Pads", image: "/images/hase-3.webp", alt: "Y10K batting pads" },
];

const hardBallBats: Product[] = [
  { name: "Beat 11.0 – English Willow Cricket Bat", image: "/images/Beat-11.0-Englis-1.webp", alt: "Beat 11.0 English willow cricket bat" },
  { name: "Beat 12.0 – English Willow Cricket Bat", image: "/images/Beat-11.0-Englis-2.webp", alt: "Beat 12.0 English willow cricket bat" },
  { name: "Beat 13.0 – English Willow Cricket Bat", image: "/images/Beat-11.0-Englis-3.webp", alt: "Beat 13.0 English willow cricket bat" },
  { name: "HS 2 Star – English Willow Cricket Bat", image: "/images/Beat-11.0-Englis-4.webp", alt: "HS 2 Star English willow cricket bat" },
  { name: "HS 41 – English Willow Bat – Babar Azam Edition", image: "/images/Beat-11.0-Englis-5.webp", alt: "HS 41 English willow cricket bat, Babar Azam edition" },
  { name: "HS 41 Pro Edition English Willow Bat", image: "/images/Beat-11.0-Englis-6.webp", alt: "HS 41 Pro Edition English willow cricket bat" },
  { name: "HS 96 – English Willow Cricket Bat", image: "/images/Beat-11.0-Englis-7.webp", alt: "HS 96 English willow cricket bat" },
  { name: "HS Y10K – English Willow Cricket Bat", image: "/images/Beat-11.0-Englis-8.webp", alt: "HS Y10K English willow cricket bat" },
  { name: "Icon Marlon Samuels – English Willow Bat", image: "/images/Beat-11.0-Englis-9.webp", alt: "Icon Marlon Samuels English willow cricket bat" },
];

const keepingGloves: Product[] = [
  { name: "HS 41 Wicket Keeping Gloves", image: "/images/HS-41-Wicket.webp", alt: "HS 41 wicket keeping gloves" },
];

const kitBags: Product[] = [
  { name: "Duffel Kit Bag", image: "/images/DUFFEL-BAG.webp", alt: "Black and blue duffel cricket kit bag" },
];

const battingGloveRelated: Product[] = [
  { name: "HS T20 Batting Gloves", image: "/images/HS-1.webp", alt: "HS T20 batting gloves" },
  { name: "VXI Limited Edition Football", image: "/images/HS-2.webp", alt: "VXI limited edition football" },
  { name: "HS 41 – English Willow Bat – Babar Azam Edition", image: "/images/HS-3.webp", alt: "HS 41 English willow cricket bat, Babar Azam edition" },
  { name: "Icon Marlon Samuels Batting Gloves", image: "/images/HS-4.webp", alt: "Icon Marlon Samuels batting gloves" },
  { name: "HS 2 Star Batting Gloves", image: "/images/HS-5.webp", alt: "HS 2 Star batting gloves" },
  { name: "HS 2 Star – Batting Pads", image: "/images/HS-6.webp", alt: "HS 2 Star batting pads" },
];

const defaultRelated: RelatedProduct[] = [
  { name: "HS T20 Batting Gloves", image: "/images/HS-T20-Batting-Gloves-300x360.webp", alt: "HS T20 batting gloves" },
  { name: "VXI Limited Edition Football", image: "/images/VXI-Limited-Edition-Football.webp", alt: "VXI limited edition football" },
  { name: "HS 41 – English Willow Bat – Babar Azam Edition", image: "/images/b1.webp", alt: "HS 41 English willow cricket bat, Babar Azam edition" },
  { name: "HS 96 – English Willow Cricket Bat", image: "/images/b2.webp", alt: "HS 96 English willow cricket bat" },
  { name: "Y10K Batting Pads", image: "/images/b3.webp", alt: "Y10K white and purple batting pads" },
  { name: "HS 2 Star Batting Gloves", image: "/images/b4.webp", alt: "HS 2 Star white and pink batting gloves" },
];

const helmetRelated: RelatedProduct[] = [
  { image: "/images/VXI-1.webp", alt: "Black and white VXI football" },
  { image: "/images/VXI-2.webp", alt: "Pink handled English willow cricket bat" },
  { image: "/images/VXI-3.webp", alt: "Black cricket batting helmet" },
  { image: "/images/VXI-4.webp", alt: "Red and white cricket batting gloves" },
  { image: "/images/VXI-5.webp", alt: "White and red cricket batting gloves" },
  { image: "/images/VXI-6.webp", alt: "VXI English willow cricket bat" },
];

const battingPadsRelated: RelatedProduct[] = [
  { name: "HS 96 – English Willow Cricket Bat", image: "/images/HS-96-English-1.webp", alt: "HS 96 English willow cricket bat" },
  { name: "Beat 13.0 – English Willow Cricket Bat", image: "/images/HS-96-English-2.webp", alt: "Beat 13.0 English willow cricket bat" },
  { name: "Icon Marlon Samuels Batting Gloves", image: "/images/HS-96-English-3.webp", alt: "Icon Marlon Samuels batting gloves" },
  { name: "HS 3 Star Batting Gloves", image: "/images/HS-96-English-4.webp", alt: "HS 3 Star batting gloves" },
  { name: "HS 2 Star Batting Gloves", image: "/images/HS-96-English-5.webp", alt: "HS 2 Star batting gloves" },
  { name: "HS 3 Star Batting Helmet", image: "/images/HS-96-English-6.webp", alt: "HS 3 Star batting helmet" },
];

const hardBallBatsRelated: RelatedProduct[] = [
  { name: "VXI Limited Edition Football", image: "/images/VXI-Limite-1.webp", alt: "VXI limited edition football" },
  { name: "HS 41 Pro Batting Helmet", image: "/images/VXI-Limite-2.webp", alt: "HS 41 Pro batting helmet" },
  { name: "HS Core 5 Batting Gloves", image: "/images/VXI-Limite-3.webp", alt: "HS Core 5 batting gloves" },
  { name: "HS 41 Wicket Keeping Gloves", image: "/images/VXI-Limite-4.webp", alt: "HS 41 wicket keeping gloves" },
  { name: "HS 3 Star Batting Helmet", image: "/images/VXI-Limite-5.webp", alt: "HS 3 Star batting helmet" },
  { name: "Core 9 Batting Gloves", image: "/images/VXI-Limite-6.webp", alt: "Core 9 batting gloves" },
];

const keepingGlovesRelated: RelatedProduct[] = [
  { name: "HS Y10K – English Willow Cricket Bat", image: "/images/Y10K-Engl-1.webp", alt: "HS Y10K English willow cricket bat" },
  { name: "HS 2 Star – English Willow Cricket Bat", image: "/images/Y10K-Engl-2.webp", alt: "HS 2 Star English willow cricket bat" },
  { name: "Icon Marlon Samuels Batting Gloves", image: "/images/Y10K-Engl-3.webp", alt: "Icon Marlon Samuels batting gloves" },
  { name: "HS Core 5 Batting Gloves", image: "/images/Y10K-Engl-4.webp", alt: "HS Core 5 batting gloves" },
  { name: "HS 41 Batting Gloves", image: "/images/Y10K-Engl-5.webp", alt: "HS 41 batting gloves" },
  { name: "HS 3 Star Batting Helmet", image: "/images/Y10K-Engl-6.webp", alt: "HS 3 Star batting helmet" },
];

const kitBagsRelated: RelatedProduct[] = [
  { name: "Y10K Batting Pads", image: "/images/Y10K-Battin-1.webp", alt: "Y10K batting pads" },
  { name: "HS Spark Batting Gloves", image: "/images/Y10K-Battin-2.webp", alt: "HS Spark batting gloves" },
  { name: "HS Core 7 Batting Gloves", image: "/images/Y10K-Battin-3.webp", alt: "HS Core 7 batting gloves" },
  { name: "HS 41 Wicket Keeping Gloves", image: "/images/Y10K-Battin-4.webp", alt: "HS 41 wicket keeping gloves" },
  { name: "Beat 11.0 – English Willow Cricket Bat", image: "/images/Y10K-Battin-5.webp", alt: "Beat 11.0 English willow cricket bat" },
  { name: "HS 2 Star – Batting Pads", image: "/images/Y10K-Battin-6.webp", alt: "HS 2 Star batting pads" },
];

function ProductTile({ name, image, alt }: Product) {
  return (
    <article className="min-w-0 text-center">
      <div className="relative aspect-[4/5] overflow-hidden bg-white">
        <Image src={image} alt={alt} fill sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 22vw" className="scale-110 object-contain p-0.5" />
      </div>
      <h2 className="mt-3 text-[12px] font-medium leading-[1.45] text-zinc-900 sm:text-sm">{name}</h2>
    </article>
  );
}

async function CategoryTitle({ params }: PageProps) {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("sports", category);
  if (!selectedCategory) notFound();
  return <>{selectedCategory.label}</>;
}

async function CategoryProducts({ params }: PageProps) {
  const { category } = await params;
  const products = category === "batting-gloves" ? battingGloves : category === "batting-helmet" ? battingHelmets : category === "batting-pads" ? battingPads : category === "hard-ball-bats" ? hardBallBats : category === "keeping-gloves" ? keepingGloves : category === "kit-bags" ? kitBags : null;
  if (!products) return null;

  return (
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
        {products.map((product) => <ProductTile key={product.name} {...product} />)}
      </div>
    </div>
  );
}

async function CategoryRelatedProducts({ params }: PageProps) {
  const { category } = await params;
  const products = category === "batting-gloves" ? battingGloveRelated : category === "batting-helmet" ? helmetRelated : category === "batting-pads" ? battingPadsRelated : category === "hard-ball-bats" ? hardBallBatsRelated : category === "keeping-gloves" ? keepingGlovesRelated : category === "kit-bags" ? kitBagsRelated : defaultRelated;
  return <>{products.map((product) => (
    <article key={product.name} className="min-w-0 text-center">
      <div className="relative aspect-square overflow-hidden bg-white">
        <Image src={product.image} alt={product.alt} fill sizes="100px" className="scale-[1.2] object-contain p-0.5" />
      </div>
      {product.name && <p className="mt-2 text-[12px] font-semibold leading-4 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{product.name}</p>}
    </article>
  ))}</>;
}

export default function SportsCategoryRoute({ params }: PageProps) {
  return (
    <SportsCategoryFrame
      title={
        <Suspense fallback={<span aria-label="Loading category" className="inline-block h-9 w-44 animate-pulse rounded bg-white/20 sm:h-11 sm:w-56" />}>
          <CategoryTitle params={params} />
        </Suspense>
      }
      relatedContent={
        <Suspense fallback={null}>
          <CategoryRelatedProducts params={params} />
        </Suspense>
      }
    >
      <Suspense fallback={null}>
        <CategoryProducts params={params} />
      </Suspense>
    </SportsCategoryFrame>
  );
}
