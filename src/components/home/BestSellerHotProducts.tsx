"use client";

import { useState } from "react";
import { hotFeaturedProducts, hotNewProducts, hotSaleProducts, premiumProducts } from "@/lib/home-products";
import { ProductCard } from "@/components/products/ProductCard";

const productTabs = ["NEW", "FEATURED", "ON SALE"] as const;

export function BestSellerHotProducts() {
  const [activeTab, setActiveTab] = useState<(typeof productTabs)[number]>("NEW");
  const bestSeller = premiumProducts.find((product) => product.slug === "portugal-2026-fifa-world-cup-jersey")!;
  const productsByTab = {
    NEW: hotNewProducts,
    FEATURED: hotFeaturedProducts,
    "ON SALE": hotSaleProducts,
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.65fr)] lg:gap-8 lg:px-10">
        <div className="h-fit self-start px-4 pb-3 pt-4 sm:px-6" style={{ border: "2px solid #ff1424" }}>
          <h2 className="text-xl font-semibold leading-7 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>Best Seller</h2>
          <div className="mt-3"><ProductCard product={bestSeller} /></div>
        </div>

        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
            <h2 className="text-xl font-semibold leading-7 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>Hot Products</h2>
            <div role="tablist" aria-label="Hot product collections" className="flex items-center gap-5 sm:gap-7">
              {productTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b pb-1 text-[11px] font-medium transition-colors ${activeTab === tab ? "border-zinc-900 text-zinc-950" : "border-transparent text-zinc-500 hover:text-zinc-900"}`}
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div role="tabpanel" className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8">
            {productsByTab[activeTab].map((product, index) => (
              <div key={`${activeTab}-${product.slug}`} className="hot-product-tab-card min-w-0" style={{ animationDelay: `${index * 45}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
