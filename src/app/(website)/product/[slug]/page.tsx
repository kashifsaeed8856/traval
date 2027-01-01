import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Send } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductPurchaseActions } from "@/components/products/ProductPurchaseActions";
import { Price } from "@/components/products/Price";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import { ProductInformationTabs } from "@/components/products/ProductInformationTabs";
import { getHomeProduct, homeProducts } from "@/lib/home-products";
import { productMetadata } from "@/lib/seo-metadata";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return homeProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getHomeProduct(slug);
  if (!product) return { title: "Product", robots: { index: false, follow: true } };
  return productMetadata(product, slug);
}

async function ProductDetails({ params }: PageProps) {
  const { slug } = await params;
  const product = getHomeProduct(slug);
  if (!product) notFound();
  const relatedProducts = homeProducts.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 4);
  const isAcMilanAway = product.slug === "ac-milan-away-shirt-2024-2025";
  const galleryImages = product.gallery?.length ? product.gallery : [product.image];
  const galleryThumbnails = isAcMilanAway ? [
    "https://salmansports.com/wp-content/uploads/2025/09/AC-Milan-Away-2024-25-Shirt-100x100.webp",
    "https://salmansports.com/wp-content/uploads/2025/09/AC-Milan-Away-Shirt-2024-2025-100x100.webp",
  ] : undefined;
  const acMilanDescription = isAcMilanAway ? {
    intro: "AC Milan Away Jersey 2024-25 is now available online in Pakistan. Shop quality football shirts and kits with customization options.",
    features: [
      "Exports quality fabric",
      "All sizes available",
      "Original design, fully printed jersey",
      "Customization available for names and numbers",
      "Delivery across Pakistan",
      "Price: 1,995 PKR",
      "Delivery time: 5–6 working days",
    ],
    fabric: "100% polyester, regular fit, lightweight, with moisture management and sublimated printing.",
    closing: "Grab your fully printed AC Milan Away Jersey 2024-25 now!",
    recommendations: [
      { name: "Manchester United Jersey 2025-26", href: "https://salmansports.com/product/manchester-united-shirt/" },
      { name: "Netherlands World Cup Jersey 2022", href: "https://salmansports.com/product/netherlands-world-cup-jersey-2022/" },
      { name: "France World Cup Jersey 2022", href: "https://salmansports.com/product/france-world-cup-jersey-2022/" },
      { name: "Morocco World Cup Jersey 2022", href: "https://salmansports.com/product/morocco-fifa-world-cup-jersey/" },
      { name: "Germany World Cup Jersey 2022", href: "https://salmansports.com/product/germany-world-cup-jersey-2022/" },
      { name: "Portugal World Cup Jersey 2022", href: "https://salmansports.com/product/portugal-world-cup-jersey/" },
      { name: "Argentina World Cup Jersey 2022", href: "https://salmansports.com/product/argentina-world-cup-jersey-2022/" },
      { name: "Brazil World Cup Jersey 2022", href: "https://salmansports.com/product/brazil-world-cup-jersey-2022/" },
      { name: "Spain World Cup Jersey 2022", href: "https://salmansports.com/product/spain-world-cup-jersey-2022/" },
      { name: "Arsenal 2025-26 Home Jersey", href: "https://salmansports.com/product/arsenal-football-jersey" },
    ],
  } : undefined;

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10">
        <ProductImageGallery key={product.slug} images={galleryImages} thumbnails={galleryThumbnails} initialIndex={isAcMilanAway ? 1 : 0} name={product.name} />
        <div className="flex flex-col justify-center">
          <nav aria-label="Breadcrumb" className="text-xs text-zinc-500"><Link href="/" className="hover:text-red-600">Home</Link><span aria-hidden="true"> / </span><Link href={product.categoryHref} className="hover:text-red-600">{product.category}</Link><span aria-hidden="true"> / </span><span aria-current="page" className="text-zinc-900">{product.name}</span></nav>
          <h1 className="mt-7 text-3xl font-semibold leading-tight tracking-[-0.02em] text-zinc-950 sm:text-4xl">{product.name}</h1>
          <Price product={product} className="mt-4 block text-lg font-semibold text-red-600" />
          <ProductPurchaseActions product={product} />
          {product.shortDescription && <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-600">{product.shortDescription}</p>}
          {product.description && <div className="mt-3 max-w-xl whitespace-pre-line text-sm leading-6 text-zinc-600">{product.description}</div>}
          <dl className="mt-6 grid gap-4 border-t border-zinc-300 pt-4 text-sm">
            {product.sku && <div><dt className="inline font-medium text-zinc-950">SKU: </dt><dd className="inline text-zinc-400">{product.sku}</dd></div>}
            <div><dt className="inline font-medium text-zinc-950">Category: </dt><dd className="inline text-zinc-400"><Link href={product.categoryHref} className="hover:text-red-600">{product.category}</Link></dd></div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-zinc-950">Share:</span>
            <a aria-label="Share on Facebook" title="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://salmansports.com/product/${product.slug}/`)}`} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-full border border-zinc-200 bg-white text-base font-bold text-zinc-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600 hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">f</a>
            <a aria-label="Share on X" title="Share on X" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://salmansports.com/product/${product.slug}/`)}&text=${encodeURIComponent(product.name)}`} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-full border border-zinc-200 bg-white text-sm font-semibold text-zinc-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600 hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">X</a>
            <a aria-label="Share on Pinterest" title="Share on Pinterest" href={`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(`https://salmansports.com/product/${product.slug}/`)}&description=${encodeURIComponent(product.name)}`} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-full border border-zinc-200 bg-white text-base font-bold text-zinc-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600 hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">P</a>
            <a aria-label="Share on LinkedIn" title="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://salmansports.com/product/${product.slug}/`)}`} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-full border border-zinc-200 bg-white text-[11px] font-bold text-zinc-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600 hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">in</a>
            <a aria-label="Share on Telegram" title="Share on Telegram" href={`https://t.me/share/url?url=${encodeURIComponent(`https://salmansports.com/product/${product.slug}/`)}&text=${encodeURIComponent(product.name)}`} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-600 hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"><Send aria-hidden="true" className="size-4" /></a>
          </div>
        </div>
      </section>
      <ProductInformationTabs productName={product.name} category={product.category} categoryHref={product.categoryHref} attributes={product.attributes} sizes={product.sizes} description={product.description || product.shortDescription} descriptionDetails={acMilanDescription} />
      {relatedProducts.length > 0 && <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10"><h2 className="mb-5 text-xl font-black uppercase tracking-tight">More {product.category}</h2><div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{relatedProducts.map((item) => <ProductCard key={item.slug} product={item} />)}</div></section>}
    </main>
  );
}

function ProductPageFallback() {
  return (
    <main aria-busy="true" className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <div className="grid animate-pulse gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="min-h-[380px] bg-zinc-100 sm:min-h-[540px]" />
        <div className="flex flex-col justify-center gap-4">
          <div className="h-3 w-48 rounded bg-zinc-200" />
          <div className="h-10 w-3/4 rounded bg-zinc-200" />
          <div className="h-6 w-32 rounded bg-zinc-200" />
          <div className="h-12 w-48 rounded bg-zinc-200" />
        </div>
      </div>
    </main>
  );
}

export default function ProductPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProductPageFallback />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
