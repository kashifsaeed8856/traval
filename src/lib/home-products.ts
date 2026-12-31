export interface HomeProduct {
  slug: string;
  name: string;
  category: string;
  categoryHref: string;
  image: string;
  imageAlt: string;
  price?: number;
}

export const premiumProducts: HomeProduct[] = [
  {
    slug: "lahore-qalandars-psl-shirt-2025",
    name: "Lahore Qalandars PSL Shirt 2025",
    category: "PSL",
    categoryHref: "/sportswear/psl-jerseys",
    image: "/images/shop/lahore-qalandars-psl-shirt-2025.webp",
    imageAlt: "Lahore Qalandars PSL 2025 shirt",
    price: 1995,
  },
  {
    slug: "pakistan-cricket-world-cup-jersey-2023",
    name: "Pakistan Cricket World Cup Jersey 2023",
    category: "Cricket",
    categoryHref: "/cricket",
    image: "/images/shop/pakistan-cricket-world-cup-jersey-2023.webp",
    imageAlt: "Pakistan Cricket World Cup 2023 jersey",
    price: 1995,
  },
  {
    slug: "pakistan-jersey-t20-world-cup-2024",
    name: "Pakistan Jersey T20 World Cup 2024",
    category: "Cricket",
    categoryHref: "/cricket",
    image: "/images/shop/pakistan-jersey-t20-world-cup-2024.webp",
    imageAlt: "Pakistan T20 World Cup 2024 jersey",
    price: 1995,
  },
  {
    slug: "barcelona-away-shirt-2024-25",
    name: "Barcelona Away Shirt 2024-25",
    category: "Football",
    categoryHref: "/football",
    image: "/images/shop/barcelona-away-shirt-2024-25.webp",
    imageAlt: "Barcelona black away shirt for 2024-25",
    price: 1995,
  },
  {
    slug: "real-madrid-shirt-2025-26",
    name: "Real Madrid Shirt 2025-26",
    category: "Football",
    categoryHref: "/football",
    image: "/images/shop/real-madrid-shirt-2025-26.webp",
    imageAlt: "Real Madrid home shirt for 2025-26",
    price: 1995,
  },
  {
    slug: "portugal-2026-fifa-world-cup-jersey",
    name: "Portugal 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/portugal-2026-fifa-world-cup-jersey.webp",
    imageAlt: "Portugal 2026 FIFA World Cup jersey",
    price: 1995,
  },
];

export const heroProducts: HomeProduct[] = [
  {
    slug: "inter-miami-away-shirt-2025-26",
    name: "Inter Miami Away Shirt 2025-26",
    category: "Football",
    categoryHref: "/football",
    image: "/images/Inter Miami Away Shirt 2025-26.webp",
    imageAlt: "Inter Miami black away shirt with pink details",
  },
  {
    slug: "pakistan-asia-cup-cricket-shirt-2025",
    name: "Pakistan Asia Cup Cricket Shirt 2025",
    category: "Cricket",
    categoryHref: "/cricket",
    image: "/images/Pakistan Asia Cup Cricket Shirt 2025.webp",
    imageAlt: "Pakistan green Asia Cup cricket shirt",
  },
  {
    slug: "manchester-united-third-jersey-2025-26",
    name: "Manchester United Third Jersey 2025-26",
    category: "Football",
    categoryHref: "/football",
    image: "/images/Manchester United Third Jersey 2025-26.webp",
    imageAlt: "Manchester United black third jersey with gold details",
  },
  {
    slug: "pakistan-t20-world-cup-shirt-2026",
    name: "Pakistan T20 World Cup Shirt 2026",
    category: "Cricket",
    categoryHref: "/cricket",
    image: "/images/Pakistan-T20-Worldcup-Shirt-2024--600x720.webp",
    imageAlt: "Pakistan green T20 World Cup cricket shirt",
  },
];

export const hotProducts: HomeProduct[] = [
  {
    slug: "united-states-2026-fifa-world-cup-jersey",
    name: "United States 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/usa-2026-fifa-world-cup-jersey.webp",
    imageAlt: "United States 2026 red and white FIFA World Cup jersey",
  },
  {
    slug: "united-states-2026-away-jersey",
    name: "United States 2026 Away Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/usa-2026-away-jersey.webp",
    imageAlt: "Black United States 2026 away jersey",
  },
  {
    slug: "turkey-2026-fifa-world-cup-jersey-2",
    name: "Turkey 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/turkey-2026-fifa-world-cup-jersey.webp",
    imageAlt: "White and red Turkey 2026 FIFA World Cup jersey",
  },
  {
    slug: "turkey-2026-fifa-world-cup-jersey",
    name: "Turkey 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/sweden-2026-fifa-world-cup-jersey.webp",
    imageAlt: "Yellow Sweden 2026 FIFA World Cup jersey",
  },
  {
    slug: "spain-2026-fifa-world-cup-jersey",
    name: "Spain 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/spain-2026-fifa-world-cup-jersey.webp",
    imageAlt: "Red and navy Spain 2026 FIFA World Cup jersey",
  },
  {
    slug: "spain-2026-fifa-world-cup-away-jersey",
    name: "Spain 2026 FIFA World Cup Away Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/spain-2026-fifa-world-cup-away-jersey.webp",
    imageAlt: "White Spain 2026 FIFA World Cup away jersey",
  },
];

export const homeProducts = [...premiumProducts, ...heroProducts, ...hotProducts];

export function getHomeProduct(slug: string) {
  return homeProducts.find((product) => product.slug === slug);
}

export function formatHomePrice(product: HomeProduct) {
  return typeof product.price === "number" ? `Rs ${product.price.toLocaleString("en-PK")}` : "Price on request";
}
