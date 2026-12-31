"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { hotProducts, premiumProducts } from "@/lib/home-products";

const productTabs = ["NEW", "FEATURED", "ON SALE"] as const;

export function BestSellerHotProducts() {
  const [activeTab, setActiveTab] = useState<(typeof productTabs)[number]>("NEW");
  const bestSeller = premiumProducts.find((product) => product.slug === "portugal-2026-fifa-world-cup-jersey")!;

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.65fr)] lg:gap-8 lg:px-10">
        <div className="px-4 pb-5 pt-4 sm:px-6" style={{ border: "2px solid #ff1424" }}>
          <h2 className="text-xl font-semibold leading-7 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>Best Seller</h2>
          <Link href={`/products/${bestSeller.slug}`} className="group mt-3 block text-center">
            <div className="relative mx-auto aspect-[4/5] max-w-[360px] overflow-hidden">
              <Image src={bestSeller.image} alt={bestSeller.imageAlt} fill sizes="(max-width: 1023px) 80vw, 30vw" className="object-contain" />
            </div>
            <span className="mt-2 block text-[15px] font-semibold leading-5 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{bestSeller.name}</span>
          </Link>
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
            {hotProducts.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="group block min-w-0 text-center">
                <div className="relative aspect-[4/4.5] overflow-hidden">
                  <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 18vw" className="object-contain" />
                </div>
                <span className="mt-2 block text-[15px] font-semibold leading-5 text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{product.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
