import importedCatalog from "@/lib/imported-catalog.json";
import importedRelatedProducts from "@/lib/imported-related-products.json";

export interface HomeProduct {
  slug: string;
  name: string;
  category: string;
  categoryHref: string;
  image: string;
  imageAlt: string;
  price?: number;
  sku?: string;
  sizes?: readonly string[];
  sourceVerified?: boolean;
  requiresSelection?: boolean;
  regularPrice?: number;
  salePrice?: number | null;
  categorySlugs?: readonly string[];
  categoryPositions?: Readonly<Record<string, number>>;
  gallery?: readonly string[];
  sourceProductId?: number;
  stockStatus?: string;
  attributes?: readonly { name: string; options: readonly string[] }[];
  description?: string;
  shortDescription?: string;
  variations?: readonly ProductVariation[];
  isPurchasable?: boolean;
}

export interface ProductVariation {
  id: number;
  attributes: Readonly<Record<string, string>>;
  price?: number;
  available: boolean;
}

export const verifiedJerseySizes = [
  "New Born", "1-2Y", "3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y", "13-14Y",
  "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL",
] as const;

const verifiedFifaSizes = [
  "New Born", "1-2Y", "3-4Y", "5-6Y", "7-8Y", "9-10Y", "11-12Y", "13-14Y",
  "XS", "S", "M", "L", "XL", "XXL", "3XL", "5XL",
] as const;

const premiumSeed: HomeProduct[] = [
  {
    slug: "lahore-qalandars-psl-shirt-2025",
    name: "Lahore Qalandars PSL Shirt 2025",
    category: "PSL",
    categoryHref: "/sportswear/psl-jerseys",
    image: "/images/shop/lahore-qalandars-psl-shirt-2025.webp",
    imageAlt: "Lahore Qalandars PSL 2025 shirt",
    price: 1995,
    sku: "LQ25",
    sizes: verifiedJerseySizes,
    sourceVerified: true,
    requiresSelection: true,
  },
  {
    slug: "pakistan-cricket-world-cup-jersey-2023",
    name: "Pakistan Cricket World Cup Jersey 2023",
    category: "Cricket",
    categoryHref: "/cricket",
    image: "/images/shop/pakistan-cricket-world-cup-jersey-2023.webp",
    imageAlt: "Pakistan Cricket World Cup 2023 jersey",
    price: 1995,
    sourceVerified: true,
    requiresSelection: true,
  },
  {
    slug: "pakistan-jersey-t20-world-cup-2024",
    name: "Pakistan Jersey T20 World Cup 2024",
    category: "Cricket",
    categoryHref: "/cricket",
    image: "/images/shop/pakistan-jersey-t20-world-cup-2024.webp",
    imageAlt: "Pakistan T20 World Cup 2024 jersey",
    price: 1995,
    sourceVerified: true,
    requiresSelection: true,
  },
  {
    slug: "barcelona-away-shirt-2024-25",
    name: "Barcelona Away Shirt 2024-25",
    category: "Football",
    categoryHref: "/football",
    image: "/images/shop/barcelona-away-shirt-2024-25.webp",
    imageAlt: "Barcelona black away shirt for 2024-25",
    price: 1995,
    sourceVerified: true,
    requiresSelection: true,
  },
  {
    slug: "real-madrid-shirt-2025-26",
    name: "Real Madrid Shirt 2025-26",
    category: "Football",
    categoryHref: "/football",
    image: "/images/shop/real-madrid-shirt-2025-26.webp",
    imageAlt: "Real Madrid home shirt for 2025-26",
    price: 1995,
    sourceVerified: true,
    requiresSelection: true,
  },
  {
    slug: "portugal-2026-fifa-world-cup-jersey",
    name: "Portugal 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/portugal-2026-fifa-world-cup-jersey.webp",
    imageAlt: "Portugal 2026 FIFA World Cup jersey",
    price: 1995,
    sourceVerified: true,
    requiresSelection: true,
  },
];

const heroSeed: HomeProduct[] = [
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

const hotSeed: HomeProduct[] = [
  {
    slug: "united-states-2026-fifa-world-cup-jersey",
    name: "United States 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/usa-2026-fifa-world-cup-jersey.webp",
    imageAlt: "United States 2026 red and white FIFA World Cup jersey",
    price: 1995,
    sourceVerified: true,
    sizes: verifiedFifaSizes,
  },
  {
    slug: "united-states-2026-away-jersey",
    name: "United States 2026 Away Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/usa-2026-away-jersey.webp",
    imageAlt: "Black United States 2026 away jersey",
    price: 1995,
    sourceVerified: true,
    sizes: verifiedFifaSizes,
  },
  {
    slug: "turkey-2026-fifa-world-cup-jersey-2",
    name: "Turkey 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/turkey-2026-fifa-world-cup-jersey.webp",
    imageAlt: "White and red Turkey 2026 FIFA World Cup jersey",
    price: 1995,
    sourceVerified: true,
    sizes: verifiedFifaSizes,
  },
  {
    slug: "spain-2026-fifa-world-cup-jersey",
    name: "Spain 2026 FIFA World Cup Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/spain-2026-fifa-world-cup-jersey.webp",
    imageAlt: "Red and navy Spain 2026 FIFA World Cup jersey",
    price: 1995,
    sourceVerified: true,
    sizes: verifiedFifaSizes,
  },
  {
    slug: "spain-2026-fifa-world-cup-away-jersey",
    name: "Spain 2026 FIFA World Cup Away Jersey",
    category: "FIFA WC Jerseys",
    categoryHref: "/sportswear/fifa-wc-jerseys",
    image: "/images/shop/hot-products/spain-2026-fifa-world-cup-away-jersey.webp",
    imageAlt: "White Spain 2026 FIFA World Cup away jersey",
    price: 1995,
    sourceVerified: true,
    sizes: verifiedFifaSizes,
  },
];

const importedProducts = importedCatalog as unknown as HomeProduct[];
export const catalogProducts = importedProducts;
const importedBySlug = new Map(importedProducts.map((product) => [product.slug, product]));
const getProductsBySlug = (slugs: readonly string[]) => slugs.flatMap((slug) => {
  const product = importedBySlug.get(slug) ?? hotSeed.find((item) => item.slug === slug);
  return product ? [product] : [];
});
const hotNewSlugs = [
  "united-states-2026-fifa-world-cup-jersey",
  "united-states-2026-away-jersey",
  "turkey-2026-fifa-world-cup-jersey-2",
  "turkey-2026-fifa-world-cup-jersey",
  "spain-2026-fifa-world-cup-jersey",
  "spain-2026-fifa-world-cup-away-jersey",
] as const;
const hotSaleSlugs = [
  "i8-esports-travel-t-shirt",
  "orange-tracksuit-women",
  "pakistan-cricket-team-cap",
  "pti-flags",
  "pakistan-flag-face-mask",
  "palestine-flag",
] as const;
const sourceRelatedProductsByCategory = importedRelatedProducts as unknown as Record<string, HomeProduct[]>;
const manuallyAddedRelatedImages: Readonly<Record<string, string>> = {
  "brazil-2026-fifa-world-cup-jersey": "https://salmansports.com/wp-content/uploads/2026/06/Brazil-2026-FIFA-World-Cup-Jersey-300x360.webp",
  "argentina-world-cup-jersey-2026": "https://salmansports.com/wp-content/uploads/2026/06/Argentina-2026-FIFA-World-Cup-Shirt-Messi-Jersey-300x360.webp",
  "pti-maflar": "https://salmansports.com/wp-content/uploads/2025/11/pti-mafral-300x360.webp",
  "money-heist-hoodie": "https://salmansports.com/wp-content/uploads/2025/10/Money-Heist-Hoodie-Black-300x360.webp",
  "absolutely-not-pti-shirt-imran-khan": "https://salmansports.com/wp-content/uploads/2025/09/Absolutely-Not-T-Shirt-Imran-Khan-300x360.webp",
  "all-will-be-well-imran-khan-t-shirt": "https://salmansports.com/wp-content/uploads/2025/11/All-will-be-well-One-way-or-another-300x360.webp",
  "behind-you-skipper-t-shirt-imran-khan": "https://salmansports.com/wp-content/uploads/2025/10/behind-you-skipper-imran-khan-t-shirt-scaled-1-300x360.webp",
  "cornered-tiger-t-shirt-imran-khan-1992": "https://salmansports.com/wp-content/uploads/2025/10/Cornered-Tiger-T-Shirt-Imran-Khan-1992-300x360.webp",
  "imran-khan-absolutely-not-t-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Imran-Khan-Absolutely-Not-T-Shirt-300x360.webp",
  "love-respect-support-for-imran-khan-t-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Love-Respect-Support-for-Imran-Khan-300x360.webp",
  "pakistan-champions-trophy-shirt-2017": "https://salmansports.com/wp-content/uploads/2025/12/Pakistan-ICC-Champions-Trophy-Shirt-2017-300x360.webp",
  "england-odi-world-cup-jersey-2023": "https://salmansports.com/wp-content/uploads/2025/11/England-2023-worldcup-jersey-300x360.webp",
  "australia-t20-world-cup-shirt-2024": "https://salmansports.com/wp-content/uploads/2025/11/Australia-T20-Worldcup-Shirt-2024-300x360.webp",
  "sydney-thunders-2024-25-bbl-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Sydney-Thunders-2023-24-BBL-Shirt-300x360.webp",
  "colombia-2026-fifa-world-cup-away-jersey": "https://salmansports.com/wp-content/uploads/2026/06/Colombia-2026-FIFA-World-Cup-Away-Jersey-300x360.webp",
  "canada-2026-fifa-world-cup-jersey": "https://salmansports.com/wp-content/uploads/2026/06/Canada-2026-FIFA-World-Cup-Jersey-300x360.webp",
  "brazil-2026-world-cup-away-jersey": "https://salmansports.com/wp-content/uploads/2026/06/Brazil-2026-World-Cup-Away-Jersey-300x360.webp",
  "belgium-2026-world-cup-away-jersey": "https://salmansports.com/wp-content/uploads/2026/06/Belgium-2026-FIFA-World-Cup-Away-Jersey-300x360.webp",
  "al-hilal-sfc-football-shirt-2024-25": "https://salmansports.com/wp-content/uploads/2025/11/Al-Hilal-2024-25-Shirt-300x360.webp",
  "pakistan-baseball-jersey-white-edition": "https://salmansports.com/wp-content/uploads/2025/09/Pakistan-Baseball-Jersey-%E2%80%93-White-Edition-300x360.webp",
  "gujarat-titans-2025-jersey": "https://salmansports.com/wp-content/uploads/2025/11/Gujrat-Titans-IPL-Jersey-2025-300x360.webp",
  "england-t20-world-cup-shirt-2024": "https://salmansports.com/wp-content/uploads/2025/11/England-T20-Worldcup-Shirt-2024-300x360.webp",
  "australia-cricket-world-cup-2023-jersey": "https://salmansports.com/wp-content/uploads/2025/11/Australia-Cricket-World-Cup-2023-jersey--300x360.webp",
  "afghanistan-2024-t20-world-cup-shirt": "https://salmansports.com/wp-content/uploads/2025/11/Afghanistan-2024-T20-World-Cup-Shirt-300x360.webp",
  "australia-champions-trophy-shirt-2025": "https://salmansports.com/wp-content/uploads/2025/11/Australia-ICC-Champions-Trophy-Shirt-2025-300x360.webp",
  "sydney-sixers-2025-26-bbl-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Sydney-Sixers-2025-26-BBL-Shirt-BABAR-300x360.webp",
  "afghanistan-champions-trophy-shirt-2025": "https://salmansports.com/wp-content/uploads/2025/09/Afghanistan-Champions-Trophy-Shirt-2025-300x360.webp",
  "england-champions-trophy-shirt-2025": "https://salmansports.com/wp-content/uploads/2025/11/England-ICC-Champions-Trophy-Shirt-2025-cricket-300x360.webp",
  "india-odi-cricket-world-cup-jersey-2023": "https://salmansports.com/wp-content/uploads/2025/11/India-Cricket-Team-ODI-World-Cup-Jersey-2023-f-1-300x360.webp",
  "england-odi-cricket-jersey-2024-25": "https://salmansports.com/wp-content/uploads/2025/11/England-ODI-Shirt-2024-25-300x360.avif",
  "india-champions-trophy-shirt-2025": "https://salmansports.com/wp-content/uploads/2025/11/India-Champions-Trophy-Shirt-2025-HD-300x360.webp",
  "sydney-sixers-2024-bbl-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Sydney-Sixers-2025-26-BBL-Shirt-300x360.webp",
  "perth-scorchers-2024-25-bbl-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Perth-Scorchers-2023-24-BBL-Shirt-300x360.webp",
  "hobart-hurricanes-2024-25-bbl-shirt": "https://salmansports.com/wp-content/uploads/2025/10/Hobart-Hurricanes-2023-24-BBL-Shirt-300x360.webp",
  "barcelona-home-shirt-2024-25": "https://salmansports.com/wp-content/uploads/2025/11/FC-Barcelona-2024-25-Home-Shirt-Lamine-Yamal-1-300x360.webp",
  "arsenal-football-jersey-2025-26": "https://salmansports.com/wp-content/uploads/2025/11/Arsenal-Home-Jersey-2025-26-300x360.webp",
  "argentina-home-shirt-2024-25": "https://salmansports.com/wp-content/uploads/2025/11/Argentina-Home-Shirt-2024-25-300x360.webp",
  "argentina-2022-world-cup-away-jersey": "https://salmansports.com/wp-content/uploads/2025/11/argentina-2022-world-cup-away-jersey-300x360.webp",
  "al-ittihad-fc-football-jersey-2024-25": "https://salmansports.com/wp-content/uploads/2025/11/Al-Ittihad-2024-25-Home-Shirt-300x360.webp",
  "ac-milan-home-jersey-2025-26": "https://salmansports.com/wp-content/uploads/2025/11/AC-MILAN-2025-26-Home-Jersey-front-300x360.webp",
  "india-asia-cup-shirt-2025": "/images/India-Asia-Cup-Shirt-1.webp",
  "canada-2024-t20-world-cup-shirt": "/images/Canada-T20-Worl-1.webp",
  "hs-t20-batting-gloves": "/images/HS-T20-Batting-Gloves-300x360.webp",
  "vxi-limited-edition-football": "/images/VXI-Limited-Edition-Football.webp",
  "hs-y10k-english-willow-cricket-bat": "/images/Y10K-Engl-1.webp",
  "hs-2-star-english-willow-cricket-bat": "/images/HS 2 Star – English Willow Cricket Bat.webp",
  "beat-11-0-english-willow-cricket-bat": "/images/Beat 11.0 – English Willow Cricket Bat.webp",
  "hs-core-5-batting-gloves": "/images/Core-5.webp",
  "hs-96-english-willow-cricket-bat": "/images/HS-96-English-1.webp",
  "beat-13-0-english-willow-cricket-bat": "/images/Beat 13.0 – English Willow Cricket Bat.webp",
  "y10k-batting-pads": "/images/Y10K-Battin-1.webp",
  "hs-3-star-batting-gloves": "/images/HS 3 Star Batting Gloves.webp",
  "hs-41-wicket-keeping-gloves": "/images/HS-41-Wicket.webp",
  "core-9-batting-gloves": "/images/Core-9.webp",
  "hs-core-7-batting-gloves": "/images/Core-7.webp",
  "hs-2-star-batting-pads": "/images/HS 2 Star – Batting Pads.webp",
};
const curatedRelatedSlugsByCategory: Readonly<Record<string, readonly string[]>> = {
  accessories: [
    "fifa-world-cup-26-trionda-pro-football-2",
    "brazil-2026-world-cup-away-jersey",
    "belgium-2026-world-cup-away-jersey",
    "argentina-2026-fifa-world-cup-away-jersey",
    "i8-esports-travel-t-shirt",
    "washable-face-mask-anti-smog-pollution",
  ],
  customized: [
    "wooden-name-engraved-pen",
    "puma-black-cap",
    "pti-flags",
    "palestine-flag",
  ],
  cricket: [
    "gujarat-titans-2025-jersey",
    "england-champions-trophy-shirt-2025",
    "australia-champions-trophy-shirt-2025",
    "sydney-sixers-2025-26-bbl-shirt",
    "sydney-sixers-2024-bbl-shirt",
    "birmingham-phoenix-2024-shirt",
  ],
  collection: [
    "jamaica-2026-fifa-world-cup-jersey",
    "italy-football-jersey-2026",
    "italy-2026-world-cup-away-jersey",
    "england-2026-fifa-world-cup-jersey-white",
    "egypt-2026-fifa-world-cup-home-jersey",
    "argentina-2026-fifa-world-cup-away-jersey",
  ],
  casual: [
    "canada-2026-fifa-world-cup-jersey",
    "pakistan-t20-world-cup-shirt-2026",
    "qaidi-no-804-imran-khan-t-shirt",
    "friends-t-shirt",
    "puma-black-cap",
    "pti-flags",
  ],
  "big-bash-league": [
    "pakistan-champions-trophy-jersey-2025",
    "india-champions-trophy-shirt-2025",
    "perth-scorchers-2024-25-bbl-shirt",
    "birmingham-phoenix-2024-shirt",
    "islamabad-united-psl-away-shirt-2025",
    "afghanistan-champions-trophy-shirt-2025",
  ],
  esports: [
    "i8-esports-pubg-jersey-2024",
    "australia-champions-trophy-shirt-2025",
    "chicago-bulls-jersey-nba-basketball",
    "islamabad-united-psl-away-shirt-2025",
    "afghanistan-champions-trophy-shirt-2025",
    "absolutely-not-pti-shirt-imran-khan",
  ],
  women: [
    "women-shorts-t-shirt",
    "girls-shorts-t-shirt-puma",
    "friends-t-shirt",
    "new-york-knicks-jersey-nba-basketball",
    "minnesota-timberwolves-jersey-nba-basketball",
    "absolutely-not-pti-shirt-imran-khan",
  ],
  men: [
    "belgium-2026-world-cup-away-jersey",
    "pti-kurta-imran-khan",
    "prisoner-no-804-imran-khan-t-shirt",
    "absolutely-not-pti-shirt-imran-khan",
    "friends-t-shirt",
    "behind-you-skipper-t-shirt-imran-khan",
  ],
  hoodies: [
    "women-nightwear-set-trousers-t-shirt",
    "pakistan-cricket-hoodie-green",
    "money-heist-hoodie",
    "imran-khan-absolutely-not-t-shirt",
    "cornered-tiger-t-shirt-imran-khan-1992",
    "boston-celtics-jersey-nba-basketball",
  ],
  "hot-products-on-sale": [
    "england-2026-away-world-cup-jersey",
    "colombia-2026-fifa-world-cup-away-jersey",
    "belgium-2026-world-cup-away-jersey",
    "argentina-world-cup-jersey-2026",
    "pakistan-t20-world-cup-shirt-2026",
    "cornered-tiger-t-shirt-imran-khan-1992",
  ],
  "hot-products-new": [
    "france-fifa-world-cup-jersey-2026",
    "brazil-2026-fifa-world-cup-jersey",
    "belgium-2026-world-cup-away-jersey",
    "pakistan-t20-world-cup-shirt-2026",
    "grounding-rafales-t-shirt-j-10c-x-pl-15e",
    "absolutely-not-pti-shirt-imran-khan",
  ],
  "hot-products-featured": [
    "barcelona-away-shirt-2024-25",
    "arsenal-third-jersey-2025-26",
    "al-nassr-third-shirt-2025-26",
    "al-nassr-third-shirt-2023-24",
    "ac-milan-home-jersey-2025-26",
    "ac-milan-away-shirt-2024-2025",
  ],
  "the-hundred": [
    "canada-2024-t20-world-cup-shirt",
    "australia-champions-trophy-shirt-2025",
    "sydney-thunders-2024-25-bbl-shirt",
    "sydney-sixers-2025-26-bbl-shirt",
    "hobart-hurricanes-2024-25-bbl-shirt",
    "afghanistan-champions-trophy-shirt-2025",
  ],
  "t-shirts": [
    "brazil-2026-world-cup-away-jersey",
    "brazil-2026-fifa-world-cup-jersey",
    "argentina-world-cup-jersey-2026",
    "when-injustice-becomes-law-t-shirt",
    "pti-maflar",
    "pti-kurta-imran-khan",
  ],
  "champions-trophy": [
    "england-odi-world-cup-jersey-2023",
    "australia-t20-world-cup-shirt-2024",
    "afghanistan-2024-t20-world-cup-shirt",
    "sydney-thunders-2024-25-bbl-shirt",
    "perth-scorchers-2024-25-bbl-shirt",
    "melbourne-renegades-2024-25-bbl-shirt",
  ],
  "best-seller": [
    "gujarat-titans-2025-jersey",
    "england-t20-world-cup-shirt-2024",
    "england-odi-world-cup-jersey-2023",
    "melbourne-stars-2024-25-bbl-shirt",
    "birmingham-phoenix-2024-shirt",
    "adelaide-strikers-2024-25-bbl-shirt",
  ],
  "pti-merchandise": [
    "canada-2026-fifa-world-cup-jersey",
    "brazil-2026-fifa-world-cup-jersey",
    "argentina-world-cup-jersey-2026",
    "pti-maflar",
    "money-heist-hoodie",
    "behind-you-skipper-t-shirt-imran-khan",
  ],
  baseball: ["pakistan-baseball-jersey-white-edition"],
  basketball: [
    "colombia-2026-fifa-world-cup-away-jersey",
    "canada-2026-fifa-world-cup-jersey",
    "brazil-2026-world-cup-away-jersey",
    "belgium-2026-world-cup-away-jersey",
    "al-hilal-sfc-football-shirt-2024-25",
    "pakistan-baseball-jersey-white-edition",
  ],
  "ipl-jerseys": [
    "canada-2024-t20-world-cup-shirt",
    "australia-t20-world-cup-shirt-2024",
    "india-champions-trophy-shirt-2025",
    "sydney-sixers-2025-26-bbl-shirt",
    "sydney-sixers-2024-bbl-shirt",
    "brisbane-heat-2024-25-bbl-shirt",
  ],
  football: [
    "barcelona-home-shirt-2024-25",
    "arsenal-third-jersey-2025-26",
    "argentina-2022-world-cup-away-jersey",
    "al-nassr-away-jersey-2025-26",
    "al-ittihad-fc-football-jersey-2024-25",
    "al-hilal-sfc-football-shirt-2024-25",
  ],
  "fifa-wc-jerseys": [
    "barcelona-home-shirt-2024-25",
    "al-nassr-third-shirt-2025-26",
    "al-nassr-2025-26-jersey-ronaldo",
    "al-ittihad-fc-football-jersey-2024-25",
    "ac-milan-home-jersey-2025-26",
    "i8-esports-jersey-pmgc-2024",
  ],
  "psl-jerseys": [
    "india-odi-cricket-world-cup-jersey-2023",
    "india-asia-cup-shirt-2025",
    "afghanistan-2024-t20-world-cup-shirt",
    "sydney-thunders-2024-25-bbl-shirt",
    "sydney-sixers-2025-26-bbl-shirt",
    "melbourne-renegades-2024-25-bbl-shirt",
  ],
  "kit-bags": [
    "beat-12-0-english-willow-cricket-bat",
    "hs-spark-batting-gloves",
    "hs-5-star-batting-gloves",
    "hs-3-star-batting-gloves",
    "hs-41-wicket-keeping-gloves",
    "hs-2-star-batting-pads",
  ],
  "keeping-gloves": [
    "hs-t20-batting-gloves",
    "icon-marlon-samuels-english-willow-bat",
    "hs-96-english-willow-cricket-bat",
    "icon-marlon-samuels-batting-gloves",
    "hs-core-5-batting-gloves",
    "hs-3-star-batting-helmet",
  ],
  "hard-ball-bats": [
    "hs-y10k-english-willow-cricket-bat",
    "hs-96-english-willow-cricket-bat",
    "y10k-batting-pads",
    "hs-41-batting-pads",
    "hs-3-star-batting-gloves",
    "hs-41-wicket-keeping-gloves",
  ],
  "batting-pads": [
    "icon-marlon-samuels-english-willow-bat",
    "hs-y10k-english-willow-cricket-bat",
    "beat-13-0-english-willow-cricket-bat",
    "y10k-batting-pads",
    "hs-41-batting-gloves",
    "hs-3-star-batting-helmet",
  ],
  "batting-helmet": [
    "icon-marlon-samuels-english-willow-bat",
    "beat-13-0-english-willow-cricket-bat",
    "hs-core-5-batting-gloves",
    "hs-41-batting-gloves",
    "duffel-kit-bag",
    "beat-11-0-english-willow-cricket-bat",
  ],
  "sports-equipment": [
    "hs-y10k-english-willow-cricket-bat",
    "hs-96-english-willow-cricket-bat",
    "hs-41-pro-edition-english-willow-bat",
    "beat-12-0-english-willow-cricket-bat",
    "hs-spark-batting-gloves",
    "hs-core-7-batting-gloves",
  ],
  "batting-gloves": [
    "icon-marlon-samuels-english-willow-bat",
    "y10k-batting-pads",
    "hs-41-pro-batting-helmet",
    "hs-core-7-batting-gloves",
    "hs-41-batting-gloves",
    "hs-2-star-batting-gloves",
  ],
};
export const premiumProducts = premiumSeed.map((product) => importedBySlug.get(product.slug) ?? product);
export const heroProducts = heroSeed.map((product) => importedBySlug.get(product.slug) ?? product);
export const hotNewProducts = getProductsBySlug(hotNewSlugs);
export const hotFeaturedProducts = hotNewProducts;
export const hotSaleProducts = getProductsBySlug(hotSaleSlugs);
export const hotProducts = hotNewProducts;
export const homeProducts = [...new Map([...premiumProducts, ...heroProducts, ...hotProducts, ...importedProducts].map((product) => [product.slug, product])).values()];

export function getHomeProduct(slug: string) {
  return homeProducts.find((product) => product.slug === slug);
}

export function getRelatedCatalogProducts(categorySlug: string, limit = 6) {
  const curatedSlugs = curatedRelatedSlugsByCategory[categorySlug];
  const sourceProducts = curatedSlugs
    ? curatedSlugs.map((slug) => importedBySlug.get(slug)).filter((product): product is HomeProduct => Boolean(product))
    : sourceRelatedProductsByCategory[categorySlug] ?? [];
  const completeSourceProducts = sourceProducts.map((product) => {
    const canonical = importedBySlug.get(product.slug);
    return canonical ? { ...canonical, ...product, requiresSelection: canonical.requiresSelection, stockStatus: canonical.stockStatus } : product;
  }).filter((product) => product.sourceVerified && typeof product.price === "number" && product.price > 0 && product.image);
  const categoryFallback = catalogProducts.filter((product) => product.categorySlugs?.includes(categorySlug) && product.sourceVerified && typeof product.price === "number" && product.price > 0 && product.image)
    .toSorted((left, right) => (left.categoryPositions?.[categorySlug] ?? Number.MAX_SAFE_INTEGER) - (right.categoryPositions?.[categorySlug] ?? Number.MAX_SAFE_INTEGER));
  const products = curatedSlugs ? completeSourceProducts : [...completeSourceProducts, ...categoryFallback];
  return [...new Map(products.map((product) => [product.slug, product])).values()]
    .slice(0, limit)
    .map((product) => ({
      ...product,
      image: categorySlug === "best-seller" || categorySlug === "accessories" || categorySlug === "customized" || categorySlug === "cricket" || categorySlug === "collection" || categorySlug === "champions-trophy" || categorySlug === "casual" || categorySlug === "big-bash-league" || categorySlug === "esports" || categorySlug === "women" || categorySlug === "the-hundred" || categorySlug === "t-shirts" || categorySlug === "batting-pads" || categorySlug === "batting-helmet" || categorySlug === "batting-gloves" || categorySlug === "kit-bags" || categorySlug === "keeping-gloves" || categorySlug === "hard-ball-bats" || categorySlug === "sports-equipment" || categorySlug === "psl-jerseys" || categorySlug === "men" || categorySlug === "ipl-jerseys" || categorySlug === "hoodies" || categorySlug === "football" || categorySlug === "hot-products-on-sale" || categorySlug === "hot-products-new" || categorySlug === "hot-products-featured" || categorySlug === "fifa-wc-jerseys"
        ? product.image
        : manuallyAddedRelatedImages[product.slug] ?? product.image,
    }));
}

export function formatHomePrice(product: HomeProduct) {
  return typeof product.price === "number" ? `Rs ${product.price.toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "Price on request";
}
