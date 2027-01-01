"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { formatPKR } from "@/lib/price-format";
import { useCartStore } from "@/store/cart-store";

export function CartPageContent() {
  const items = useCartStore((state) => state.items);
  const remove = useCartStore((state) => state.remove);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const clear = useCartStore((state) => state.clear);

  useEffect(() => { void useCartStore.persist.rehydrate(); }, []);

  const totalIsKnown = items.every((item) => typeof item.price === "number");
  const subtotal = totalIsKnown ? items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0) : null;

  return (
    <main className="mx-auto min-h-[55vh] max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-500"><Link href="/" className="hover:text-red-600">Home</Link><span aria-hidden="true"> / </span><span aria-current="page" className="text-zinc-900">Cart</span></nav>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">Your order</p><h1 className="mt-2 text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl">Shopping Cart</h1></div>
        {items.length > 0 && <button type="button" onClick={clear} className="text-sm font-semibold text-zinc-500 transition-colors hover:text-red-600">Clear cart</button>}
      </div>

      {items.length === 0 ? (
        <section className="mx-auto flex max-w-lg flex-col items-center py-20 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-zinc-100 text-zinc-500"><ShoppingBag aria-hidden="true" className="size-7" /></span>
          <h2 className="mt-5 text-xl font-bold text-zinc-950">Your cart is empty</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-500">Browse the collection and add the gear or teamwear you need.</p>
          <Link href="/sportswear" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-red-600 px-7 text-sm font-bold text-white transition-colors hover:bg-red-700">Explore sportswear <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </section>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <section aria-label="Cart items" className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white px-4 sm:px-6">
            {items.map((item) => (
              <article key={item.id} className="flex gap-4 py-5 sm:gap-6">
                <Link href={item.href} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-zinc-50 sm:size-28"><Image src={item.image} alt={item.title} fill sizes="112px" className="object-contain p-2" /></Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0"><Link href={item.href} className="line-clamp-2 font-bold text-zinc-950 transition-colors hover:text-red-600">{item.title}</Link><p className="mt-1 text-sm text-zinc-500">{typeof item.price === "number" ? formatPKR(item.price) : "Price confirmed on WhatsApp"}</p></div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div role="group" aria-label={`Quantity of ${item.title}`} className="inline-flex h-9 items-center overflow-hidden rounded-full border border-zinc-300">
                      <button type="button" aria-label={`Decrease ${item.title} quantity`} disabled={item.quantity <= 1} onClick={() => setQuantity(item.id, item.quantity - 1)} className="grid h-full w-9 place-items-center text-zinc-600 transition-colors hover:bg-red-600 hover:text-white disabled:text-zinc-300">−</button>
                      <span className="min-w-9 text-center text-sm tabular-nums text-zinc-900">{item.quantity}</span>
                      <button type="button" aria-label={`Increase ${item.title} quantity`} onClick={() => setQuantity(item.id, item.quantity + 1)} className="grid h-full w-9 place-items-center text-zinc-600 transition-colors hover:bg-red-600 hover:text-white">+</button>
                    </div>
                    <button type="button" aria-label={`Remove ${item.title}`} onClick={() => remove(item.id)} className="grid size-9 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600"><Trash2 aria-hidden="true" className="size-4" /></button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
            <h2 className="text-lg font-extrabold text-zinc-950">Order summary</h2>
            <div className="mt-5 flex items-center justify-between border-b border-zinc-200 pb-4 text-sm"><span className="text-zinc-500">Subtotal</span><span className="font-bold text-zinc-950">{subtotal === null ? "Confirm on WhatsApp" : formatPKR(subtotal)}</span></div>
            <div className="flex items-center justify-between border-b border-zinc-200 py-4 text-sm"><span className="text-zinc-500">Shipping</span><span className="font-medium text-zinc-700">Confirmed with your order</span></div>
            <p className="mt-4 text-xs leading-5 text-zinc-500">Final delivery charges and payment details will be confirmed by Salman Sports before your order is placed.</p>
            <Link href="/checkout" className="mt-6 flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-sm font-bold text-white transition-colors hover:bg-red-700">Continue to checkout <ArrowRight aria-hidden="true" className="size-4" /></Link>
            <Link href="/sportswear" className="mt-4 block text-center text-sm font-semibold text-zinc-600 transition-colors hover:text-red-600">Continue shopping</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
