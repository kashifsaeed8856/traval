"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { formatHomePrice, type HomeProduct } from "@/lib/home-products";

export function ProductCard({ product }: { product: HomeProduct }) {
  const addToCart = useCartStore((state) => state.add);
  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wishlistItems = useWishlistStore((state) => state.items);
  const isSaved = wishlistItems.some((item) => item.id === product.slug);
  const productHref = `/products/${product.slug}`;

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/4.5] overflow-hidden bg-[#f6f6f4]">
        <Link href={productHref} aria-label={`View ${product.name}`} className="absolute inset-0 z-0">
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 639px) 80vw, (max-width: 1023px) 42vw, 24vw" className="object-contain p-5 transition-transform duration-500 group-hover:scale-[1.04] sm:p-7" />
        </Link>
        <span className="absolute left-3 top-3 z-10 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-600">{product.category}</span>
        <button type="button" aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} aria-pressed={isSaved} onClick={() => toggleWishlist({ id: product.slug, title: product.name, image: product.image, href: productHref })} className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white text-zinc-700 shadow-sm transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">
          <Heart aria-hidden="true" className={`size-4 ${isSaved ? "fill-red-600 text-red-600" : ""}`} />
        </button>
        <button type="button" onClick={() => addToCart({ id: product.slug, title: product.name, image: product.image, href: productHref, price: product.price })} className="absolute inset-x-3 bottom-3 z-10 flex min-h-10 translate-y-0 items-center justify-center gap-2 bg-zinc-950 text-[10px] font-bold uppercase tracking-[0.12em] text-white opacity-100 transition duration-200 hover:bg-red-600 focus-visible:translate-y-0 focus-visible:opacity-100 sm:translate-y-2 sm:opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
          <ShoppingBag aria-hidden="true" className="size-3.5" /> Add to bag
        </button>
      </div>
      <div className="pt-3">
        <Link href={productHref} className="block text-sm font-semibold leading-5 text-zinc-900 transition-colors hover:text-red-600">{product.name}</Link>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-zinc-600">{formatHomePrice(product)}</span>
          <Link href={productHref} aria-label={`View ${product.name}`} className="inline-flex size-8 shrink-0 items-center justify-center text-zinc-500 transition-colors hover:text-red-600"><ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </div>
    </article>
  );
}
