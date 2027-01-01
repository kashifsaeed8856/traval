import type { Metadata } from "next";
import type { HomeProduct } from "@/lib/home-products";
import { formatHomePrice } from "@/lib/home-products";

const siteName = "Salman Sports";

function categorySeoTitle(title: string) {
  const label = title.replace(/\s+/g, " ").trim();

  if (label.length <= 11) return `Shop ${label} | Sports Gear in Pakistan | ${siteName}`;
  if (label.length <= 20) return `${label} | Sports Gear Pakistan | ${siteName}`;
  return `${label} | Gear Pakistan | ${siteName}`;
}

function trimDescription(value: string) {
  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized.length > 160 ? `${normalized.slice(0, 157).trimEnd()}...` : normalized;
}

export function categoryMetadata(title: string, canonicalPath: string, productCount: number): Metadata {
  const countText = productCount === 1 ? "1 product" : `${productCount} products`;
  const description = trimDescription(`Shop ${title} at ${siteName}. Browse ${countText} with current prices, product images, and available options.`);
  const socialTitle = categorySeoTitle(title);

  return {
    title: { absolute: socialTitle },
    description,
    publisher: siteName,
    keywords: [title, `${title} Pakistan`, "sports products", "Salman Sports"],
    robots: { index: true, follow: true },
    alternates: { canonical: canonicalPath },
    openGraph: { type: "website", siteName, title: socialTitle, description, url: canonicalPath },
    twitter: { card: "summary", title: socialTitle, description },
  };
}

export function productMetadata(product: HomeProduct, slug: string): Metadata {
  const priceText = product.sourceVerified && typeof product.price === "number" ? ` Current price: ${formatHomePrice(product)}.` : "";
  const description = trimDescription(`Shop ${product.name} at ${siteName}.${priceText} View product images, details, and available options.`);
  const socialTitle = `${product.name} | ${siteName}`;

  return {
    title: product.name,
    description,
    publisher: siteName,
    keywords: [product.name, product.category, "sports products", "Salman Sports"],
    robots: { index: true, follow: true },
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      type: "website",
      siteName,
      title: socialTitle,
      description,
      url: `/product/${slug}`,
      ...(product.image ? { images: [{ url: product.image, alt: product.imageAlt || product.name }] } : {}),
    },
    twitter: {
      card: product.image ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      ...(product.image ? { images: [product.image] } : {}),
    },
  };
}
