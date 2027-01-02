"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, ShoppingCart, X } from "lucide-react";
import { searchableNavigationLinks } from "@/lib/site-navigation";
import { useCartStore } from "@/store/cart-store";
import { homeProducts } from "@/lib/home-products";
import { formatPKR } from "@/lib/price-format";

export function HeaderActions() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const cartItems = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.remove);
  const setCartQuantity = useCartStore((state) => state.setQuantity);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const cartTotal = cartItems.every((item) => item.price !== undefined)
    ? `Rs${cartItems.reduce((total, item) => total + (item.price ?? 0) * item.quantity, 0).toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : "Price on request";

  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen && !cartOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setCartOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen, cartOpen]);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const results = normalizedQuery
    ? searchableNavigationLinks.filter((link) => link.label.toLocaleLowerCase().includes(normalizedQuery))
    : searchableNavigationLinks.filter((link) => ["Football", "Cricket", "All sports"].includes(link.label));
  const productResults = normalizedQuery
    ? homeProducts.filter((product) => `${product.name} ${product.category}`.toLocaleLowerCase().includes(normalizedQuery)).slice(0, 6)
    : [];

  function toggleSearch() {
    setCartOpen(false);
    setSearchOpen((value) => !value);
  }

  function toggleCart() {
    setSearchOpen(false);
    setCartOpen((value) => !value);
  }

  return (
    <div className="relative flex shrink-0 items-center justify-end gap-1 sm:gap-3 xl:justify-self-end">
      <button
        type="button"
        aria-label={searchOpen ? "Close search" : "Open search"}
        aria-expanded={searchOpen}
        aria-controls="header-search-panel"
        onClick={toggleSearch}
        className="grid size-9 place-items-center rounded-full text-zinc-800 transition-colors hover:bg-zinc-100 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:size-10"
      >
        {searchOpen ? <X aria-hidden="true" className="size-[19px]" /> : <Search aria-hidden="true" className="size-[19px]" />}
      </button>

      <button type="button" aria-label={`Open shopping bag preview. Cart subtotal ${cartTotal}`} aria-expanded={cartOpen} aria-controls="header-cart-panel" onClick={toggleCart} className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap px-1 text-[12px] font-bold tabular-nums text-zinc-950 transition-colors hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:text-sm">
        <ShoppingCart aria-hidden="true" className="size-[18px] shrink-0" />
        {cartTotal}
      </button>

      <Link
        href="/cart/"
        aria-label={`View shopping cart, ${cartCount} items`}
        onClick={() => {
          setSearchOpen(false);
          setCartOpen(false);
        }}
        className="relative grid size-9 place-items-center rounded-full text-zinc-900 transition-colors hover:bg-zinc-100 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:size-10"
      >
        <ShoppingBag aria-hidden="true" className="size-[19px]" />
        {cartCount > 0 && <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[9px] font-bold leading-4 text-white">{cartCount}</span>}
      </Link>

      {searchOpen && (
        <section id="header-search-panel" role="dialog" aria-label="Site search" className="absolute right-0 top-[calc(100%+18px)] z-50 w-[min(92vw,390px)] rounded-2xl border border-zinc-200 bg-white p-4 shadow-[0_20px_60px_rgba(0,0,0,0.16)] sm:p-5">
          <label htmlFor="site-search" className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-zinc-500">Search Salman Sports</label>
          <div className="flex items-center gap-2 rounded-xl border border-zinc-200 px-3 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100">
            <Search aria-hidden="true" className="size-4 shrink-0 text-zinc-400" />
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search sports or sections…"
              className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
            />
            <kbd className="hidden rounded border border-zinc-200 px-1.5 py-0.5 text-[10px] text-zinc-400 sm:block">ESC</kbd>
          </div>
          {productResults.length > 0 && <>
            <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400">Products</p>
            <div className="grid gap-1" aria-live="polite">{productResults.map((product) => <Link key={product.slug} href={`/product/${product.slug}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-red-50"><Image src={product.image} alt="" width={36} height={44} className="h-11 w-9 object-contain" /><span className="min-w-0 flex-1 text-xs font-semibold leading-5 text-zinc-800">{product.name}</span><span className="text-[10px] text-zinc-500">{product.price === undefined ? "Price unavailable" : formatPKR(product.price)}</span></Link>)}</div>
          </>}
          <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400">{normalizedQuery ? "Matching sections" : "Popular sections"}</p>
          <div className="grid gap-1" aria-live="polite">
            {results.map((result) => (
              <Link key={`${result.label}-${result.href}`} href={result.href} onClick={() => setSearchOpen(false)} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-red-50 hover:text-red-700">
                {result.label}<span aria-hidden="true" className="text-red-500">↗</span>
              </Link>
            ))}
            {results.length === 0 && productResults.length === 0 && <p className="rounded-lg bg-zinc-50 px-3 py-3 text-sm text-zinc-500">No matching products or sections. Try a sport or team name.</p>}
          </div>
        </section>
      )}

      {cartOpen && (
        <section id="header-cart-panel" role="dialog" aria-label="Shopping bag" className="absolute right-0 top-[calc(100%+18px)] z-50 w-[min(92vw,340px)] rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.16)] sm:p-6">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
            <div className="flex items-center gap-2"><ShoppingBag aria-hidden="true" className="size-4 text-red-600" /><h2 className="text-xs font-bold uppercase tracking-[0.13em]">Your shopping bag</h2></div>
            <button type="button" onClick={() => setCartOpen(false)} aria-label="Close shopping bag" className="grid size-8 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100"><X aria-hidden="true" className="size-4" /></button>
          </div>
          {cartItems.length === 0 ? (
            <div className="py-7 text-center">
              <ShoppingBag aria-hidden="true" className="mx-auto size-8 text-zinc-300" />
              <p className="mt-3 text-sm font-semibold text-zinc-900">Your bag is ready for something great.</p>
              <p className="mt-1 text-xs text-zinc-500">Your cart is currently empty.</p>
            </div>
          ) : (
            <ul className="max-h-[min(50vh,360px)] space-y-3 overflow-y-auto py-4">
              {cartItems.map((item) => (
                <li key={item.id} className="flex items-center gap-3 border-b border-zinc-100 pb-3">
                  <Image src={item.image} alt="" width={44} height={52} className="h-[52px] w-11 bg-zinc-50 object-contain p-1" />
                  <div className="min-w-0 flex-1"><Link href={item.href} onClick={() => setCartOpen(false)} className="block text-xs font-semibold leading-4 text-zinc-800 hover:text-red-600">{item.title}</Link><span className="mt-1 block text-[10px] text-zinc-500">{item.price === undefined ? "Price on request" : formatPKR(item.price)}</span><div className="mt-2 inline-flex items-center border border-zinc-200"><button type="button" aria-label={`Decrease quantity of ${item.title}`} onClick={() => setCartQuantity(item.id, item.quantity - 1)} className="grid size-7 place-items-center text-sm hover:text-red-600">−</button><span className="min-w-6 text-center text-[11px] tabular-nums">{item.quantity}</span><button type="button" aria-label={`Increase quantity of ${item.title}`} onClick={() => setCartQuantity(item.id, item.quantity + 1)} className="grid size-7 place-items-center text-sm hover:text-red-600">+</button></div></div>
                  <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title} from bag`} className="grid size-8 place-items-center rounded-full text-zinc-400 hover:bg-red-50 hover:text-red-600"><X aria-hidden="true" className="size-4" /></button>
                </li>
              ))}
            </ul>
          )}
          <div className="flex items-center justify-between border-t border-zinc-100 pt-4 text-sm"><span className="text-zinc-500">Subtotal</span><span className="font-semibold">{cartItems.length > 0 && cartItems.every((item) => item.price !== undefined) ? formatPKR(cartItems.reduce((total, item) => total + (item.price ?? 0) * item.quantity, 0)) : "Price on request"}</span></div>
          {cartItems.length > 0 && <div className="mt-4 grid grid-cols-2 gap-2"><Link href="/cart" onClick={() => setCartOpen(false)} className="flex min-h-11 items-center justify-center rounded-full border border-zinc-300 px-3 text-xs font-bold uppercase tracking-wide text-zinc-800 transition-colors hover:border-red-600 hover:text-red-600">View cart</Link><Link href="/checkout" onClick={() => setCartOpen(false)} className="flex min-h-11 items-center justify-center rounded-full bg-red-600 px-3 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-red-700">Checkout</Link></div>}
          {cartItems.length === 0 && <Link href="/sportswear" onClick={() => setCartOpen(false)} className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-zinc-950 px-4 text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-red-600">Explore sportswear</Link>}
        </section>
      )}
    </div>
  );
}
