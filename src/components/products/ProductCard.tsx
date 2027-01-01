"use client";

import Image from "next/image";
import Link from "next/link";
import { type HomeProduct } from "@/lib/home-products";
import { Price } from "@/components/products/Price";
import { ProductActionButton } from "@/components/products/ProductActionButton";
import { useCompareStore } from "@/store/compare-store";
import { useCartStore } from "@/store/cart-store";

export function ProductCard({ product, imageSizes = "(max-width: 639px) 80vw, (max-width: 1023px) 42vw, 24vw", alignActions = false }: { product: HomeProduct; imageSizes?: string; alignActions?: boolean }) {
  const compareItems = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);
  const isCompared = compareItems.some((item) => item.id === product.slug);
  const addToCart = useCartStore((state) => state.add);
  const simpleAndPurchasable = !product.requiresSelection && !product.sizes?.length && product.isPurchasable !== false && product.sourceVerified && typeof product.price === "number";
  const productHref = `/product/${product.slug}`;

  return (
    <article className={`group flex min-w-0 flex-col rounded-2xl border border-zinc-200/80 bg-white p-2.5 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:p-3 ${alignActions ? "h-full" : ""}`}>
      <div className="relative aspect-[5/6] overflow-hidden rounded-xl border border-zinc-100 bg-gradient-to-b from-zinc-50 to-white">
        <Link href={productHref} aria-label={`View ${product.name}`} className="absolute inset-0 z-0">
          {product.image ? <Image src={product.image} alt={product.imageAlt} fill sizes={imageSizes} className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.045] sm:p-4" /> : <span className="absolute inset-0 grid place-items-center p-6 text-center text-xs text-zinc-500">Verified image unavailable</span>}
        </Link>
      </div>
      <Link href={productHref} className={`mt-3 flex items-center justify-center px-1 text-[14px] font-semibold leading-[1.25] text-zinc-900 transition-colors hover:text-red-600 sm:text-base ${alignActions ? "h-12 overflow-hidden" : "min-h-12"}`}><span className={alignActions ? "line-clamp-2" : ""}>{product.name}</span></Link>
      <div className={`mt-1 flex items-center justify-center text-center ${alignActions ? "h-8" : "min-h-8"}`}>
        <Price product={product} className="text-base font-bold text-red-600" />
      </div>
      {simpleAndPurchasable ? <ProductActionButton label="Add to cart" onClick={() => addToCart({ id: product.slug, title: product.name, image: product.image, href: productHref, price: product.price })} className={`mt-3 flex w-full items-center justify-center rounded-lg bg-red-600 px-2 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${alignActions ? "h-11" : "min-h-11"}`} /> : product.requiresSelection || product.sizes?.length ? <ProductActionButton label="Select options" href={productHref} className={`mt-3 flex w-full items-center justify-center rounded-lg bg-red-600 px-2 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${alignActions ? "h-11" : "min-h-11"}`} /> : <Link href={productHref} className={`mt-3 flex w-full items-center justify-center rounded-lg bg-red-600 px-2 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 ${alignActions ? "h-11" : "min-h-11"}`}>View product</Link>}
      <button type="button" aria-pressed={isCompared} onClick={() => toggleCompare({ id: product.slug, title: product.name, image: product.image, href: productHref, category: product.category, price: product.sourceVerified && typeof product.price === "number" ? product.price : null, sku: product.sku, attributes: product.attributes?.map((attribute) => `${attribute.name}: ${attribute.options.join(", ")}`) ?? (product.sizes ? [`Sizes: ${product.sizes.join(", ")}`] : []) })} className={`mt-2 min-h-8 w-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${isCompared ? "text-red-600" : "text-blue-600 hover:text-blue-800"}`}>{isCompared ? "Remove from Compare" : "Add to Compare"}</button>
    </article>
  );
}
