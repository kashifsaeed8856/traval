"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HomeProduct } from "@/lib/home-products";
import { ProductGrid } from "@/components/products/ProductGrid";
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

function relatedPrice(product: HomeProduct) {
  const formatReferencePrice = (amount: number) => `₨${amount.toLocaleString("en-PK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const isSale = typeof product.salePrice === "number" && typeof product.regularPrice === "number" && product.salePrice < product.regularPrice;
  if (isSale) return <><del className="mr-1 text-zinc-400">{formatReferencePrice(product.regularPrice!)}</del>{formatReferencePrice(product.salePrice!)}</>;
  return product.sourceVerified && typeof product.price === "number" ? formatReferencePrice(product.price) : "Price on request";
}

export function CatalogListing({ products, categorySlug, relatedProducts = [] }: { products: HomeProduct[]; categorySlug?: string; relatedProducts?: HomeProduct[] }) {
  const addToCart = useCartStore((state) => state.add);
  const relatedActionClass = "mt-2 flex h-9 w-full shrink-0 items-center justify-center whitespace-nowrap rounded bg-red-600 px-2 text-white transition-colors hover:bg-red-700";
  const relatedActionStyle = { fontFamily: "Roboto, sans-serif", fontSize: "16px", fontWeight: 500, lineHeight: "16px", color: "#fff" } as const;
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
        <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="mb-5 text-2xl font-semibold uppercase tracking-[0.01em] text-black sm:text-[28px]">Categories</h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-[14px] leading-5 text-zinc-800 sm:text-[15px] lg:grid-cols-1 lg:gap-y-[7px]">
            {categories.map(([label, slug]) => <li key={slug}><Link href={`/product-category/${slug}`} className="transition-colors hover:text-red-600">{label}</Link></li>)}
          </ul>
        </section>

        {categorySlug === "baseball" ? <section aria-labelledby="filters-heading" className="mt-8 py-5">
          <h2 id="filters-heading" className="text-3xl font-semibold text-zinc-900">Filters</h2>
        </section> : <section aria-labelledby="filters-heading" className="mt-8 border-t border-zinc-200 pt-5">
          <h2 id="filters-heading" className="text-3xl font-semibold text-zinc-900">Filters</h2>
          <h3 className="mt-5 text-2xl font-medium text-zinc-800">Price</h3>
          <div className="mt-3">
            <div className="relative h-6" aria-label={`Price range Rs ${minValue} to Rs ${maxValue}`}>
              <div className="absolute inset-x-2 top-[10px] h-1 rounded-full bg-zinc-200">
                <div className="absolute h-1 rounded-full bg-[#ff642d]" style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }} />
              </div>
              <input aria-label="Minimum price filter" type="range" min={priceMin} max={priceMax} value={minValue} onChange={(event) => updateRange(setMinPrice, Math.min(Number(event.target.value), maxValue), priceMin)} className="catalog-price-range" />
              <input aria-label="Maximum price filter" type="range" min={priceMin} max={priceMax} value={maxValue} onChange={(event) => updateRange(setMaxPrice, Math.max(Number(event.target.value), minValue), priceMax)} className="catalog-price-range" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-sm text-[#24314c]">
              <output className="min-w-[80px] rounded border border-[#33425e] px-3 py-3">Rs{minValue.toLocaleString("en-PK")}</output>
              <output className="min-w-[80px] rounded border border-[#33425e] px-3 py-3 text-right">Rs{maxValue.toLocaleString("en-PK")}</output>
            </div>
            {(minPrice || maxPrice) && <button type="button" onClick={() => { setMinPrice(""); setMaxPrice(""); setPage(1); }} className="mt-3 text-xs font-semibold text-red-600 hover:text-red-800">Clear price filter</button>}
          </div>
        </section>}

        {relatedProducts.length > 0 && <section aria-labelledby="related-heading" className={`mt-8 pt-5 ${categorySlug === "baseball" ? "" : "border-t border-zinc-200"}`}>
          <h2 id="related-heading" className="mb-4 text-xl font-semibold leading-7 text-[#242424]">Related products</h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-5">
            {relatedProducts.slice(0, 6).map((product) => <article key={product.slug} className="min-w-0 text-center">
              <Link href={`/product/${product.slug}`} className="relative mx-auto block aspect-[5/6] w-full max-w-[124px] overflow-hidden bg-white">
                {product.image ? <Image src={product.image} alt={product.imageAlt} fill sizes="124px" className="scale-[1.06] object-contain" /> : <span className="grid h-full place-items-center text-[10px] text-zinc-500">Image unavailable</span>}
              </Link>
              <Link href={`/product/${product.slug}`} className="mt-2 line-clamp-2 block min-h-8 text-xs font-medium leading-4 text-[#242424] hover:text-red-600">{product.name}</Link>
              <span className="mt-1 flex min-h-5 items-center justify-center text-xs font-semibold text-red-600">{relatedPrice(product)}</span>
              {product.requiresSelection || product.sizes?.length || product.isPurchasable === false || !product.sourceVerified || typeof product.price !== "number"
                ? <Link href={`/product/${product.slug}`} className={relatedActionClass} style={relatedActionStyle}>Select options</Link>
                : <button type="button" onClick={() => addToCart({ id: product.slug, title: product.name, image: product.image, href: `/product/${product.slug}`, price: product.price })} className={relatedActionClass} style={relatedActionStyle}>Add to cart</button>}
            </article>)}
          </div>
        </section>}

      </aside>

      <section aria-label="Products" className="min-w-0">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5 text-[15px] text-zinc-600 sm:text-base">
          <p aria-live="polite">Showing {start}–{end} of {sortedProducts.length} results</p>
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
