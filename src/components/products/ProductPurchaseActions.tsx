"use client";

import { MessageCircle, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import type { HomeProduct } from "@/lib/home-products";

export function ProductPurchaseActions({ product }: { product: HomeProduct }) {
  const add = useCartStore((state) => state.add);
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <button type="button" onClick={() => add({ id: product.slug, title: product.name, image: product.image, href: `/products/${product.slug}`, price: product.price })} className="inline-flex min-h-12 items-center gap-2 bg-zinc-950 px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-red-600"><ShoppingBag aria-hidden="true" className="size-4" /> Add to bag</button>
      <a href="https://wa.link/nx3dft" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 border border-zinc-300 px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-900 transition-colors hover:border-zinc-900"><MessageCircle aria-hidden="true" className="size-4" /> Ask about this product</a>
    </div>
  );
}
