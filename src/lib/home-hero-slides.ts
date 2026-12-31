export interface HomeHeroSlide {
  id: string;
  headingLines: string[];
  accentLine?: number;
  accentSize: "large" | "compact";
  year: string;
  product: string;
  slug: string;
  image: string;
  imageAlt: string;
  theme: "t20" | "miami" | "asia" | "united";
}

export const homeHeroSlides: HomeHeroSlide[] = [
  {
    id: "inter-miami-away-2025-26",
    headingLines: ["Inter Miami", "AWAY JERSEY"],
    accentLine: 1,
    accentSize: "large",
    year: "2025-26",
    product: "Inter Miami Away Shirt 2025–26",
    slug: "inter-miami-away-shirt-2025-26",
    image: "/images/hero/Inter Miami Away Shirt 2025-26-cutout.webp",
    imageAlt: "Inter Miami black away jersey with pink details, 2025–26",
    theme: "miami",
  },
  {
    id: "pakistan-asia-cup-2025",
    headingLines: ["PAKISTAN", "ASIA CUP", "SHIRT"],
    accentLine: 1,
    accentSize: "compact",
    year: "2025",
    product: "Pakistan Asia Cup Cricket Shirt 2025",
    slug: "pakistan-asia-cup-cricket-shirt-2025",
    image: "/images/hero/Pakistan Asia Cup Cricket Shirt 2025-cutout.webp",
    imageAlt: "Pakistan cricket shirt from the 2025 Asia Cup collection",
    theme: "asia",
  },
  {
    id: "manchester-united-third-kit-2025-26",
    headingLines: ["MANCHESTER", "UNITED", "THIRD KIT"],
    accentLine: 1,
    accentSize: "compact",
    year: "2025-26",
    product: "Manchester United Third Jersey 2025–26",
    slug: "manchester-united-third-jersey-2025-26",
    image: "/images/hero/Manchester United Third Jersey 2025-26-cutout.webp",
    imageAlt: "Manchester United black third jersey with gold details, 2025–26",
    theme: "united",
  },
  {
    id: "pakistan-t20-world-cup-shirt-2026",
    headingLines: ["PAKISTAN", "T20 WORLD CUP", "SHIRT"],
    accentSize: "compact",
    year: "2026",
    product: "Pakistan T20 World Cup Shirt 2026",
    slug: "pakistan-t20-world-cup-shirt-2026",
    image: "/images/hero/Pakistan-T20-Worldcup-Shirt-2024--600x720-cutout.webp",
    imageAlt: "Pakistan T20 World Cup cricket shirt, 2026 design",
    theme: "t20",
  },
];
