"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HomeProduct } from "@/lib/home-products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Price } from "@/components/products/Price";
import { ProductActionButton } from "@/components/products/ProductActionButton";
import { useCartStore } from "@/store/cart-store";

const pageSize = 9;
const categories = [
  ["FIFA WC Jerseys", "fifa-wc-jerseys"], ["Hot Products (Featured)", "hot-products-featured"],
  ["Hot Products (New)", "hot-products-new"], ["Hot Products (On sale)", "hot-products-on-sale"],
  ["Football", "football"], ["Hoodies", "hoodies"], ["IPL Jerseys", "ipl-jerseys"],
  ["Men", "men"], ["PSL Jerseys", "psl-jerseys"], ["PTI Merchandise", "pti-merchandise"],
  ["Sports Equipment", "sports-equipment"], ["Hard Ball Bats", "hard-ball-bats"],
  ["Keeping Gloves", "keeping-gloves"], ["Kit Bags", "kit-bags"], ["Batting Gloves", "batting-gloves"],
  ["Batting Helmet", "batting-helmet"], ["Batting Pads", "batting-pads"], ["T-Shirts", "t-shirts"],
  ["The Hundred", "the-hundred"], ["Women", "women"], ["Esports", "esports"],
  ["Basketball", "basketball"], ["Big Bash League", "big-bash-league"], ["Casual", "casual"],
  ["Champions Trophy", "champions-trophy"], ["Collection", "collection"], ["Cricket", "cricket"],
  ["Customized", "customized"], ["Accessories", "accessories"], ["Best Seller", "best-seller"],
  ["Baseball", "baseball"],
] as const;

export function CatalogListing({ products, categorySlug, relatedProducts = [] }: { products: HomeProduct[]; categorySlug?: string; relatedProducts?: HomeProduct[] }) {
  const addToCart = useCartStore((state) => state.add);
  const relatedActionClass = "mt-3 flex min-h-10 w-full shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-red-600 px-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";
  const [sort, setSort] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);

  const prices = products.map((product) => product.price).filter((price): price is number => typeof price === "number" && Number.isFinite(price) && price > 0);
  const priceMin = prices.length ? Math.floor(Math.min(...prices)) : 0;
  const priceMax = prices.length ? Math.ceil(Math.max(...prices)) : 1;
  const minValue = minPrice ? Math.max(priceMin, Math.min(priceMax, Number(minPrice))) : priceMin;
  const maxValue = maxPrice ? Math.min(priceMax, Math.max(priceMin, Number(maxPrice))) : priceMax;
  const span = Math.max(1, priceMax - priceMin);
  const minPercent = ((minValue - priceMin) / span) * 100;
  const maxPercent = ((maxValue - priceMin) / span) * 100;

  const defaultOrder = categorySlug
    ? [...products].toSorted((left, right) => (left.categoryPositions?.[categorySlug] ?? Number.MAX_SAFE_INTEGER) - (right.categoryPositions?.[categorySlug] ?? Number.MAX_SAFE_INTEGER))
    : products;
  const filteredProducts = defaultOrder.filter((product) => {
    if ((minPrice || maxPrice) && (typeof product.price !== "number" || product.price < minValue || product.price > maxValue)) return false;
    return true;
  });
  const sortedProducts = sort === "latest"
    ? [...filteredProducts].toSorted((left, right) => (right.sourceProductId ?? 0) - (left.sourceProductId ?? 0))
    : sort === "price-asc"
      ? [...filteredProducts].toSorted((left, right) => (left.price ?? Number.MAX_SAFE_INTEGER) - (right.price ?? Number.MAX_SAFE_INTEGER))
      : sort === "price-desc"
        ? [...filteredProducts].toSorted((left, right) => (right.price ?? -1) - (left.price ?? -1))
        : filteredProducts;
  const pageCount = Math.ceil(sortedProducts.length / pageSize);
  const start = sortedProducts.length ? (page - 1) * pageSize + 1 : 0;
  const end = Math.min(page * pageSize, sortedProducts.length);
  const visibleProducts = sortedProducts.slice((page - 1) * pageSize, page * pageSize);

  function updateRange(setter: (value: string) => void, value: number, boundary: number) {
    setter(value === boundary ? "" : String(value));
    setPage(1);
  }

  return (
    <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-x-20 lg:px-8 lg:py-10 nav:w-[80vw] nav:max-w-none nav:px-5">
      <aside className="min-w-0">
        {categorySlug !== "customized" && <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="mb-5 text-2xl font-semibold uppercase tracking-[0.01em] text-black sm:text-[28px]">Categories</h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-[14px] leading-5 text-zinc-800 sm:text-[15px] lg:grid-cols-1 lg:gap-y-[7px]">
            {categories.map(([label, slug]) => <li key={slug}><Link href={`/product-category/${slug}`} className="transition-colors hover:text-red-600">{label}</Link></li>)}
          </ul>
        </section>}

        {categorySlug === "baseball" ? <section aria-labelledby="filters-heading" className="mt-8 py-5">
          <h2 id="filters-heading" className="text-xl font-bold tracking-tight text-zinc-900">Filters</h2>
        </section> : <section aria-labelledby="filters-heading" className="mt-8 border-t border-zinc-200 pt-5">
          <h2 id="filters-heading" className="text-xl font-bold tracking-tight text-zinc-900">Filters</h2>
          <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-zinc-500">Price range</h3>
          <div className="mt-3">
            <div className="relative h-6" aria-label={`Price range Rs ${minValue} to Rs ${maxValue}`}>
              <div className="absolute inset-x-2 top-[10px] h-1 rounded-full bg-zinc-200">
                <div className="absolute h-1 rounded-full bg-[#ff642d]" style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }} />
              </div>
              <input aria-label="Minimum price filter" type="range" min={priceMin} max={priceMax} value={minValue} onChange={(event) => updateRange(setMinPrice, Math.min(Number(event.target.value), maxValue), priceMin)} className="catalog-price-range" />
              <input aria-label="Maximum price filter" type="range" min={priceMin} max={priceMax} value={maxValue} onChange={(event) => updateRange(setMaxPrice, Math.max(Number(event.target.value), minValue), priceMax)} className="catalog-price-range" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-sm font-semibold text-zinc-800">
              <output className="min-w-[80px] rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5">Rs {minValue.toLocaleString("en-PK")}</output>
              <output className="min-w-[80px] rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-right">Rs {maxValue.toLocaleString("en-PK")}</output>
            </div>
            {(minPrice || maxPrice) && <button type="button" onClick={() => { setMinPrice(""); setMaxPrice(""); setPage(1); }} className="mt-3 text-xs font-semibold text-red-600 hover:text-red-800">Clear price filter</button>}
          </div>
        </section>}

        {relatedProducts.length > 0 && <section aria-labelledby="related-heading" className={`mt-8 pt-5 ${categorySlug === "baseball" ? "" : "border-t border-zinc-200"}`}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="related-heading" className="text-xl font-bold leading-7 tracking-tight text-[#202020]">Related products</h2>
            <span aria-hidden="true" className="h-px flex-1 bg-zinc-200" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {relatedProducts.slice(0, 6).map((product) => <article key={product.slug} className="group min-w-0 rounded-xl border border-zinc-200 bg-white p-2 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:p-2.5">
              <Link href={`/product/${product.slug}`} aria-label={`View ${product.name}`} className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-zinc-50">
                {product.image ? <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 1023px) 40vw, 140px" className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.04]" /> : <span className="grid h-full place-items-center text-xs text-zinc-500">Image unavailable</span>}
              </Link>
              <Link href={`/product/${product.slug}`} className="mt-2 line-clamp-2 block min-h-10 text-[13px] font-semibold leading-[1.25] text-[#242424] transition-colors hover:text-red-600">{product.name}</Link>
              <span className="mt-1.5 flex min-h-6 items-center justify-center"><Price product={product} className="text-sm font-bold text-red-600" /></span>
              {product.requiresSelection || product.sizes?.length || product.isPurchasable === false || !product.sourceVerified || typeof product.price !== "number"
                ? <ProductActionButton label="Select options" href={`/product/${product.slug}`} className={relatedActionClass} />
                : <ProductActionButton label="Add to cart" onClick={() => addToCart({ id: product.slug, title: product.name, image: product.image, href: `/product/${product.slug}`, price: product.price })} className={relatedActionClass} />}
            </article>)}
          </div>
        </section>}

      </aside>

      <section aria-label="Products" className="min-w-0">
        <div className={`mb-7 flex flex-wrap items-center gap-4 border-b border-zinc-200 pb-5 text-[15px] text-zinc-600 sm:text-base ${categorySlug === "customized" ? "justify-end" : "justify-between"}`}>
          {categorySlug !== "customized" && <p aria-live="polite">Showing {start}–{end} of {sortedProducts.length} results</p>}
          <label className="flex items-center gap-3">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }} className="min-h-10 min-w-[190px] border-0 bg-transparent pr-7 text-[15px] text-zinc-700 outline-none focus-visible:ring-2 focus-visible:ring-red-600 sm:text-base">
              <option value="default">Default sorting</option>
              <option value="latest">Sort by latest</option>
              <option value="price-asc">Sort by price: low to high</option>
              <option value="price-desc">Sort by price: high to low</option>
            </select>
          </label>
        </div>

        {visibleProducts.length ? <ProductGrid products={visibleProducts} columns={3} /> : <p className="border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">No products match these filters.</p>}

        {pageCount > 1 && <nav aria-label="Catalog pages" className="mt-8 flex flex-wrap justify-center gap-2">{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={page === number ? "page" : undefined} onClick={() => { setPage(number); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`grid size-10 place-items-center border text-xs font-semibold ${page === number ? "border-red-600 bg-red-600 text-white" : "border-zinc-300 bg-white text-zinc-700 hover:border-red-600"}`}>{number}</button>)}</nav>}
      </section>

    </div>
  );
}
