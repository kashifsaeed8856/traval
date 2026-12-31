import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogCategoryPage } from "@/components/shared/CatalogCategoryPage";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";
import { catalogCategories, getCatalogCategory } from "@/lib/catalog-categories";

type PageProps = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return catalogCategories.sportswear.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("sportswear", category);
  const title = selectedCategory?.label ?? "Sportswear";
  const descriptions: Record<string, string> = {
    cricket: "Shop cricket jerseys and international team shirts from Salman Sports.",
    "psl-jerseys": "Browse Pakistan Super League jerseys and team shirts from Salman Sports.",
    football: "Shop football jerseys and club shirts from international teams.",
    "ipl-jerseys": "Browse Indian Premier League jerseys, including CSK, RCB, and other team shirts.",
    "big-bash-league": "Shop Big Bash League shirts from Adelaide, Brisbane, Hobart, Melbourne, Perth, and Sydney teams.",
    basketball: "Browse NBA basketball jerseys, including Celtics, Bulls, Lakers, and other team styles.",
    baseball: "Shop Pakistan baseball jerseys in green and white editions.",
    esports: "Browse i8 Esports PMGC, PUBG Mobile jerseys, and team apparel.",
    "champions-trophy": "Shop Champions Trophy cricket shirts and international team jerseys.",
    "fifa-wc-jerseys": "Browse FIFA World Cup jerseys and international football team shirts.",
  };
  return {
    title,
    description: descriptions[category] ?? `Browse ${title} jerseys and teamwear from Salman Sports.`,
    alternates: { canonical: `/sportswear/${category}` },
  };
}

const cricketProducts = [
  { name: "Adelaide Strikers 2024-25 BBL Shirt", image: "/images/Adelaide-Strikers-2023-1.webp", alt: "Adelaide Strikers 2024-25 BBL shirt" },
  { name: "Afghanistan 2024 T20 World Cup Shirt", image: "/images/Adelaide-Strikers-2023-2.webp", alt: "Afghanistan 2024 T20 World Cup shirt" },
  { name: "Afghanistan Champions Trophy Shirt 2025", image: "/images/Adelaide-Strikers-2023-3.webp", alt: "Afghanistan Champions Trophy shirt 2025" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/Adelaide-Strikers-2023-4.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Australia Cricket World Cup 2023 Jersey", image: "/images/Adelaide-Strikers-2023-5.webp", alt: "Australia Cricket World Cup 2023 jersey" },
  { name: "Australia T20 World Cup Shirt 2024", image: "/images/Adelaide-Strikers-2023-6.webp", alt: "Australia T20 World Cup shirt 2024" },
  { name: "Birmingham Phoenix 2024 Shirt", image: "/images/Adelaide-Strikers-2023-7.webp", alt: "Birmingham Phoenix 2024 shirt" },
  { name: "Brisbane Heat 2024-25 BBL Shirt", image: "/images/Adelaide-Strikers-2023-8.webp", alt: "Brisbane Heat 2024-25 BBL shirt" },
  { name: "Brisbane Heat 2025-26 BBL Shirt", image: "/images/Adelaide-Strikers-2023-9.webp", alt: "Brisbane Heat 2025-26 BBL shirt" },
] as const;

const cricketRelated = [
  { name: "England ODI Cricket Jersey 2024-25", image: "/images/England-ODI-Shirt-20-01.avif", alt: "England ODI cricket jersey 2024-25" },
  { name: "Australia T20 World Cup Shirt 2024", image: "/images/England-ODI-Shirt-20-02.webp", alt: "Australia T20 World Cup shirt 2024" },
  { name: "England Champions Trophy Shirt 2025", image: "/images/England-ODI-Shirt-20-03.webp", alt: "England Champions Trophy shirt 2025" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/England-ODI-Shirt-20-04.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Melbourne Renegades 2024-25 BBL Shirt", image: "/images/England-ODI-Shirt-20-05.webp", alt: "Melbourne Renegades 2024-25 BBL shirt" },
  { name: "Chennai Super Kings 2025 Jersey – CSK", image: "/images/England-ODI-Shirt-20-06.webp", alt: "Chennai Super Kings 2025 jersey" },
] as const;

const pslProducts = [
  { name: "Islamabad United PSL Away Shirt 2025", image: "/images/Islamabad-United-Away-1.webp", alt: "Islamabad United PSL away shirt 2025" },
  { name: "Islamabad United PSL Home Shirt 2025", image: "/images/Islamabad-United-Away-2.webp", alt: "Islamabad United PSL home shirt 2025" },
  { name: "Islamabad United Training Shirt 2024", image: "/images/Islamabad-United-Away-3.webp", alt: "Islamabad United training shirt 2024" },
  { name: "Islamabad United Training Shirt 2025", image: "/images/Islamabad-United-Away-4.webp", alt: "Islamabad United training shirt 2025" },
  { name: "Karachi Kings PSL Shirt 2025", image: "/images/Islamabad-United-Away-5.webp", alt: "Karachi Kings PSL shirt 2025" },
  { name: "Karachi Kings Training Shirt 2025", image: "/images/Islamabad-United-Away-6.webp", alt: "Karachi Kings training shirt 2025" },
  { name: "Lahore Qalandars Away Shirt 2025", image: "/images/Islamabad-United-Away-7.webp", alt: "Lahore Qalandars away shirt 2025" },
  { name: "Lahore Qalandars PSL Green Shirt 2024", image: "/images/Islamabad-United-Away-8.webp", alt: "Lahore Qalandars green PSL shirt 2024" },
  { name: "Lahore Qalandars PSL Red Shirt 2024", image: "/images/Islamabad-United-Away-9.webp", alt: "Lahore Qalandars red PSL shirt 2024" },
] as const;

const pslRelated = [
  { name: "India Asia Cup Shirt 2025", image: "/images/India-Asia-Cup-Shirt-1.webp", alt: "India Asia Cup shirt 2025" },
  { name: "Canada 2024 T20 World Cup Shirt", image: "/images/India-Asia-Cup-Shirt-2.webp", alt: "Canada 2024 T20 World Cup shirt" },
  { name: "Afghanistan 2024 T20 World Cup Shirt", image: "/images/India-Asia-Cup-Shirt-3.webp", alt: "Afghanistan 2024 T20 World Cup shirt" },
  { name: "India Champions Trophy Shirt 2025", image: "/images/India-Asia-Cup-Shirt-4.webp", alt: "India Champions Trophy shirt 2025" },
  { name: "England Champions Trophy Shirt 2025", image: "/images/India-Asia-Cup-Shirt-5.webp", alt: "England Champions Trophy shirt 2025" },
  { name: "Birmingham Phoenix 2024 Shirt", image: "/images/India-Asia-Cup-Shirt-6.webp", alt: "Birmingham Phoenix 2024 shirt" },
] as const;

const footballProducts = [
  { name: "AC Milan Away Shirt 2024-2025", image: "/images/AC-Milan-Away-2024-1.webp", alt: "AC Milan away shirt 2024-2025" },
  { name: "AC Milan Away Shirt 2025-26", image: "/images/AC-Milan-Away-2024-2.webp", alt: "AC Milan away shirt 2025-26" },
  { name: "AC Milan Home Jersey 2025-26", image: "/images/AC-Milan-Away-2024-3.webp", alt: "AC Milan home jersey 2025-26" },
  { name: "Al Hilal SFC Football Shirt 2024-25", image: "/images/AC-Milan-Away-2024-4.webp", alt: "Al Hilal SFC football shirt 2024-25" },
  { name: "Al Ittihad FC Football Jersey 2024-25", image: "/images/AC-Milan-Away-2024-5.webp", alt: "Al Ittihad FC football jersey 2024-25" },
  { name: "Al Nassr Away Jersey 2025-26", image: "/images/AC-Milan-Away-2024-6.webp", alt: "Al Nassr away jersey 2025-26" },
  { name: "Al-Nassr 2025-26 Jersey – Ronaldo", image: "/images/AC-Milan-Away-2024-7.webp", alt: "Al-Nassr 2025-26 jersey" },
  { name: "Al-Nassr Third Shirt 2023-24", image: "/images/AC-Milan-Away-2024-8.webp", alt: "Al-Nassr third shirt 2023-24" },
  { name: "Al-Nassr Third Shirt 2025-26", image: "/images/AC-Milan-Away-2024-9.webp", alt: "Al-Nassr third shirt 2025-26" },
] as const;

const footballRelated = [
  { name: "Barcelona Home Shirt 2024-25", image: "/images/FC-Barcelona-2024-2-1.webp", alt: "Barcelona home shirt 2024-25" },
  { name: "Arsenal Football Jersey 2025-26", image: "/images/FC-Barcelona-2024-2-2.webp", alt: "Arsenal football jersey 2025-26" },
  { name: "Argentina Home Shirt 2024-25", image: "/images/FC-Barcelona-2024-2-3.webp", alt: "Argentina home shirt 2024-25" },
  { name: "Argentina 2022 World Cup Away Jersey", image: "/images/FC-Barcelona-2024-2-4.webp", alt: "Argentina 2022 World Cup away jersey" },
  { name: "Al Ittihad FC Football Jersey 2024-25", image: "/images/FC-Barcelona-2024-2-5.webp", alt: "Al Ittihad FC football jersey 2024-25" },
  { name: "AC Milan Home Jersey 2025-26", image: "/images/FC-Barcelona-2024-2-6.webp", alt: "AC Milan home jersey 2025-26" },
] as const;

const iplProducts = [
  { name: "Chennai Super Kings 2025 Jersey – CSK", image: "/images/Chennai-Super-Kings-202-1.webp", alt: "Chennai Super Kings 2025 jersey" },
  { name: "Gujarat Titans 2025 Jersey", image: "/images/Chennai-Super-Kings-202-2.webp", alt: "Gujarat Titans 2025 jersey" },
  { name: "Kolkata Knight Riders Jersey 2025 – KKR", image: "/images/Chennai-Super-Kings-202-3.webp", alt: "Kolkata Knight Riders 2025 jersey" },
  { name: "Mumbai Indians 2025 Jersey", image: "/images/Chennai-Super-Kings-202-4.webp", alt: "Mumbai Indians 2025 jersey" },
  { name: "RCB Green Jersey 2025", image: "/images/Chennai-Super-Kings-202-5.webp", alt: "Royal Challengers Bengaluru green jersey 2025" },
  { name: "RCB Jersey 2025 – Royal Challengers Bangalore", image: "/images/Chennai-Super-Kings-202-6.webp", alt: "Royal Challengers Bangalore jersey 2025" },
  { name: "Royal Challengers Bangalore 2024 Jersey – RCB", image: "/images/Chennai-Super-Kings-202-7.webp", alt: "Royal Challengers Bangalore 2024 jersey" },
  { name: "Sunrisers Hyderabad Jersey 2025 – SRH", image: "/images/Chennai-Super-Kings-202-8.webp", alt: "Sunrisers Hyderabad jersey 2025" },
] as const;

const iplRelated = [
  { name: "India ODI Cricket World Cup Jersey 2023", image: "/images/India-Cricket-Team-O-1.webp", alt: "India ODI Cricket World Cup jersey 2023" },
  { name: "England ODI Cricket Jersey 2024-25", image: "/images/India-Cricket-Team-O-2.avif", alt: "England ODI cricket jersey 2024-25" },
  { name: "India Champions Trophy Shirt 2025", image: "/images/India-Cricket-Team-O-3.webp", alt: "India Champions Trophy shirt 2025" },
  { name: "Sydney Sixers 2024 BBL Shirt", image: "/images/India-Cricket-Team-O-4.webp", alt: "Sydney Sixers 2024 BBL shirt" },
  { name: "Perth Scorchers 2024-25 BBL Shirt", image: "/images/India-Cricket-Team-O-5.webp", alt: "Perth Scorchers 2024-25 BBL shirt" },
  { name: "Hobart Hurricanes 2024-25 BBL Shirt", image: "/images/India-Cricket-Team-O-6.webp", alt: "Hobart Hurricanes 2024-25 BBL shirt" },
] as const;

const bigBashProducts = [
  { name: "Adelaide Strikers 2024-25 BBL Shirt", image: "/images/Big Bash League1.webp", alt: "Adelaide Strikers 2024-25 BBL shirt" },
  { name: "Brisbane Heat 2024-25 BBL Shirt", image: "/images/Big Bash League2.webp", alt: "Brisbane Heat 2024-25 BBL shirt" },
  { name: "Brisbane Heat 2025-26 BBL Shirt", image: "/images/Big Bash 3.webp", alt: "Brisbane Heat 2025-26 BBL shirt" },
  { name: "Hobart Hurricanes 2024-25 BBL Shirt", image: "/images/Big Bash Big Bash League4.webp", alt: "Hobart Hurricanes 2024-25 BBL shirt" },
  { name: "Melbourne Renegades 2024-25 BBL", image: "/images/Big Bash League5.webp", alt: "Melbourne Renegades 2024-25 BBL shirt" },
  { name: "Melbourne Stars 2024-25 BBL Shirt", image: "/images/Big Bash League6.webp", alt: "Melbourne Stars 2024-25 BBL shirt" },
  { name: "Perth Scorchers 2024-25 BBL Shirt", image: "/images/Big Bash League7.webp", alt: "Perth Scorchers 2024-25 BBL shirt" },
  { name: "Sydney Sixers 2024 BBL Shirt", image: "/images/Big Bash League8.webp", alt: "Sydney Sixers 2024 BBL shirt" },
  { name: "Sydney Sixers 2025-26 BBL Shirt", image: "/images/Big Bash League9.webp", alt: "Sydney Sixers 2025-26 BBL shirt" },
] as const;

const bigBashRelated = [
  { name: "Canada 2024 T20 World Cup Shirt", image: "/images/Canada-T20-Worl-1.webp", alt: "Canada 2024 T20 World Cup shirt" },
  { name: "Pakistan Champions Trophy Jersey 2025", image: "/images/Canada-T20-Worl-2.webp", alt: "Pakistan Champions Trophy jersey 2025" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/Canada-T20-Worl-3.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Sydney Thunders 2024-25 BBL Shirt", image: "/images/Canada-T20-Worl-4.webp", alt: "Sydney Thunders 2024-25 BBL shirt" },
  { name: "Birmingham Phoenix 2024 Shirt", image: "/images/Canada-T20-Worl-5.webp", alt: "Birmingham Phoenix 2024 shirt" },
  { name: "Afghanistan Champions Trophy Shirt 2025", image: "/images/Canada-T20-Worl-6.webp", alt: "Afghanistan Champions Trophy shirt 2025" },
] as const;

const basketballProducts = [
  { name: "Boston Celtics Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-1.webp", alt: "Boston Celtics NBA basketball jersey" },
  { name: "Chicago Bulls Black Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-2.webp", alt: "Chicago Bulls black NBA basketball jersey" },
  { name: "Chicago Bulls Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-3.webp", alt: "Chicago Bulls NBA basketball jersey" },
  { name: "Grizzlies Ja Morant Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-4.webp", alt: "Grizzlies Ja Morant NBA basketball jersey" },
  { name: "Los Angeles Lakers Black Edition Jersey", image: "/images/Boston-Celtics-Jersey-5.webp", alt: "Los Angeles Lakers black edition jersey" },
  { name: "Los Angeles Lakers Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-6.webp", alt: "Los Angeles Lakers NBA basketball jersey" },
  { name: "Miami HEAT Black Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-7.webp", alt: "Miami HEAT black NBA basketball jersey" },
  { name: "Minnesota Timberwolves Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-8.webp", alt: "Minnesota Timberwolves NBA basketball jersey" },
  { name: "New York Knicks Jersey – NBA Basketball", image: "/images/Boston-Celtics-Jersey-9.webp", alt: "New York Knicks NBA basketball jersey" },
] as const;

const basketballRelated = [
  { name: "England 2026 Away World Cup Jersey", image: "/images/England-FIFA-Wor-1.webp", alt: "England 2026 away World Cup jersey" },
  { name: "Brazil 2026 World Cup Away Jersey", image: "/images/England-FIFA-Wor-2.webp", alt: "Brazil 2026 World Cup away jersey" },
  { name: "Los Angeles Lakers Jersey – NBA Basketball", image: "/images/England-FIFA-Wor-3.webp", alt: "Los Angeles Lakers NBA basketball jersey" },
  { name: "Chicago Bulls Black Jersey – NBA Basketball", image: "/images/England-FIFA-Wor-4.webp", alt: "Chicago Bulls black NBA basketball jersey" },
  { name: "Shorts – Real Madrid 2023", image: "/images/England-FIFA-Wor-5.webp", alt: "Real Madrid 2023 shorts" },
  { name: "Al Hilal SFC Football Shirt 2024-25", image: "/images/England-FIFA-Wor-6.webp", alt: "Al Hilal SFC football shirt 2024-25" },
] as const;

const baseballProducts = [
  { name: "Pakistan Baseball Jersey – Green Edition", image: "/images/Pakistan-Baseba1.webp", alt: "Pakistan baseball jersey, green edition" },
  { name: "Pakistan Baseball Jersey – White Edition", image: "/images/Pakistan-Baseba2.webp", alt: "Pakistan baseball jersey, white edition" },
] as const;

const baseballRelated = [
  { name: "Pakistan Baseball Jersey – White Edition", image: "/images/Pakistan-Ba.webp", alt: "Pakistan baseball jersey, white edition" },
] as const;

const esportsProducts = [
  { name: "i8 Esports PMGC 2024 Jacket", image: "/images/i8-PMGC-2024-1.avif", alt: "i8 Esports PMGC 2024 jacket" },
  { name: "i8 Esports PMGC 2024 Jersey", image: "/images/i8-PMGC-2024-2.avif", alt: "i8 Esports PMGC 2024 jersey" },
  { name: "i8 Esports PMSL Jersey 2025 – PUBG Mobile", image: "/images/i8-PMGC-2024-3.webp", alt: "i8 Esports PMSL PUBG Mobile jersey 2025" },
  { name: "i8 Esports PUBG Jersey 2024", image: "/images/i8-PMGC-2024-4.webp", alt: "i8 Esports PUBG jersey 2024" },
  { name: "i8 Esports Travel T-Shirt", image: "/images/i8-PMGC-2024-5.webp", alt: "i8 Esports travel T-shirt" },
] as const;

const esportsRelated = [
  { name: "i8 Esports PMSL Jersey 2025 – PUBG Mobile", image: "/images/i8-Esports-PUB-1.webp", alt: "i8 Esports PMSL PUBG Mobile jersey 2025" },
  { name: "Gujarat Titans 2025 Jersey", image: "/images/i8-Esports-PUB-2.webp", alt: "Gujarat Titans 2025 jersey" },
  { name: "England T20 World Cup Shirt 2024", image: "/images/i8-Esports-PUB-3.webp", alt: "England T20 World Cup shirt 2024" },
  { name: "England ODI Cricket Jersey 2024-25", image: "/images/i8-Esports-PUB-4.avif", alt: "England ODI cricket jersey 2024-25" },
  { name: "Australia Champions Trophy Shirt 2025", image: "/images/i8-Esports-PUB-5.webp", alt: "Australia Champions Trophy shirt 2025" },
  { name: "Birmingham Phoenix 2024 Shirt", image: "/images/i8-Esports-PUB-6.webp", alt: "Birmingham Phoenix 2024 shirt" },
] as const;

async function SportswearCategoryContent({ params }: PageProps) {
  const { category } = await params;
  const selectedCategory = getCatalogCategory("sportswear", category);
  if (!selectedCategory) notFound();
  if (category !== "football" && category !== "cricket" && category !== "psl-jerseys" && category !== "ipl-jerseys" && category !== "big-bash-league" && category !== "basketball" && category !== "baseball" && category !== "esports") {
    return <CatalogCategoryPage category={selectedCategory.label} section="Sportswear" sectionHref="/sportswear" />;
  }

  const products = category === "football" ? footballProducts : category === "cricket" ? cricketProducts : category === "psl-jerseys" ? pslProducts : category === "ipl-jerseys" ? iplProducts : category === "big-bash-league" ? bigBashProducts : category === "basketball" ? basketballProducts : category === "baseball" ? baseballProducts : esportsProducts;
  const relatedProducts = category === "football" ? footballRelated : category === "cricket" ? cricketRelated : category === "psl-jerseys" ? pslRelated : category === "ipl-jerseys" ? iplRelated : category === "big-bash-league" ? bigBashRelated : category === "basketball" ? basketballRelated : category === "baseball" ? baseballRelated : esportsRelated;
  const title = category === "football" ? "Football" : category === "cricket" ? "Cricket" : category === "psl-jerseys" ? "PSL Jerseys" : category === "ipl-jerseys" ? "IPL Jerseys" : category === "big-bash-league" ? "Big Bash League" : category === "basketball" ? "Basketball" : category === "baseball" ? "Baseball" : "Esports";

  return (
    <SportsCategoryFrame
      title={title}
      relatedContent={relatedProducts.map((product) => (
        <article key={product.name} className="min-w-0 text-center">
          <div className="relative aspect-square overflow-hidden bg-white">
            <Image src={product.image} alt={product.alt} fill sizes="100px" className={`${category === "baseball" ? "scale-[1.4]" : "scale-[1.2]"} object-contain p-0.5`} />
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

export default function SportswearCategoryRoute({ params }: PageProps) {
  return (
    <Suspense fallback={<SportsCategoryFrame title="Sportswear" />}>
      <SportswearCategoryContent params={params} />
    </Suspense>
  );
}
