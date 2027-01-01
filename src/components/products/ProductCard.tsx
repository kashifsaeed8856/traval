"use client";

import Image from "next/image";
import Link from "next/link";
import { type HomeProduct } from "@/lib/home-products";
import { Price } from "@/components/products/Price";
import { useCompareStore } from "@/store/compare-store";
import { useCartStore } from "@/store/cart-store";

export function ProductCard({ product, imageSizes = "(max-width: 639px) 80vw, (max-width: 1023px) 42vw, 24vw" }: { product: HomeProduct; imageSizes?: string }) {
  const compareItems = useCompareStore((state) => state.items);
  const toggleCompare = useCompareStore((state) => state.toggle);
  const isCompared = compareItems.some((item) => item.id === product.slug);
  const addToCart = useCartStore((state) => state.add);
  const simpleAndPurchasable = !product.requiresSelection && !product.sizes?.length && product.isPurchasable !== false && product.sourceVerified && typeof product.price === "number";
  const productHref = `/product/${product.slug}`;

  return (
    <article className="group flex min-w-0 flex-col bg-white px-2 pb-2 text-center sm:px-3">
      <div className="relative aspect-[5/6] overflow-hidden bg-white">
        <Link href={productHref} aria-label={`View ${product.name}`} className="absolute inset-0 z-0">
          {product.image ? <Image src={product.image} alt={product.imageAlt} fill sizes={imageSizes} className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03] sm:p-3" /> : <span className="absolute inset-0 grid place-items-center p-6 text-center text-xs text-zinc-500">Verified image unavailable</span>}
        </Link>
      </div>
      <Link href={productHref} className="mt-2 flex min-h-12 items-center justify-center text-[14px] font-medium leading-[1.2] text-zinc-950 transition-colors hover:text-red-600 sm:text-base">{product.name}</Link>
      <div className="mt-2 min-h-6 text-center">
        <Price product={product} className="text-base font-medium text-red-600" />
      </div>
      {simpleAndPurchasable ? <button type="button" onClick={() => addToCart({ id: product.slug, title: product.name, image: product.image, href: productHref, price: product.price })} className="mt-4 flex min-h-[52px] w-full items-center justify-center rounded-md bg-red-600 px-2 text-sm font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">Add to cart</button> : <Link href={productHref} className="mt-4 flex min-h-[52px] w-full items-center justify-center rounded-md bg-red-600 px-2 text-sm font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">{product.requiresSelection || product.sizes?.length ? "Select options" : "View product"}</Link>}
      <button type="button" aria-pressed={isCompared} onClick={() => toggleCompare({ id: product.slug, title: product.name, image: product.image, href: productHref, category: product.category, price: product.sourceVerified && typeof product.price === "number" ? product.price : null, sku: product.sku, attributes: product.attributes?.map((attribute) => `${attribute.name}: ${attribute.options.join(", ")}`) ?? (product.sizes ? [`Sizes: ${product.sizes.join(", ")}`] : []) })} className={`mt-2 min-h-8 w-full text-base font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${isCompared ? "text-red-600" : "text-blue-600 hover:text-blue-800"}`}>{isCompared ? "Remove from Compare" : "Add to Compare"}</button>
    </article>
  );
}
