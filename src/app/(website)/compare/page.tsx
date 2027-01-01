"use client";

import Image from "next/image";
import Link from "next/link";
import { useCompareStore } from "@/store/compare-store";
import { formatPKR } from "@/lib/price-format";

export default function ComparePage() {
  const items = useCompareStore((state) => state.items);
  const remove = useCompareStore((state) => state.remove);

  return (
    <main className="mx-auto min-h-[55vh] max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-600">Product comparison</p>
      <h1 className="mt-2 text-3xl font-black uppercase tracking-tight">Compare products</h1>
      {items.length === 0 ? <div className="mt-8 border border-zinc-200 p-8 text-sm text-zinc-600">No products selected. Use the compare control on any product card to add products here.</div> : (
        <div className="mt-8 overflow-x-auto border border-zinc-200">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <tbody>
              <tr><th className="w-40 border-b border-r border-zinc-200 bg-zinc-50 p-4">Product</th>{items.map((item) => <td key={item.id} className="w-60 border-b border-zinc-200 p-4"><Link href={item.href} className="block"><div className="relative aspect-square max-w-44 bg-zinc-50">{item.image ? <Image src={item.image} alt={item.title} fill sizes="176px" className="object-contain p-3" /> : <span className="absolute inset-0 grid place-items-center p-3 text-center text-xs text-zinc-500">Image unavailable</span>}</div><span className="mt-3 block font-semibold text-zinc-900 hover:text-red-600">{item.title}</span></Link></td>)}</tr>
              <tr><th className="border-b border-r border-zinc-200 bg-zinc-50 p-4">Price</th>{items.map((item) => <td key={item.id} className="border-b border-zinc-200 p-4">{item.price ? formatPKR(item.price) : "Requires verification"}</td>)}</tr>
              <tr><th className="border-b border-r border-zinc-200 bg-zinc-50 p-4">Category</th>{items.map((item) => <td key={item.id} className="border-b border-zinc-200 p-4">{item.category}</td>)}</tr>
              <tr><th className="border-b border-r border-zinc-200 bg-zinc-50 p-4">SKU</th>{items.map((item) => <td key={item.id} className="border-b border-zinc-200 p-4">{item.sku ?? "Not available"}</td>)}</tr>
              <tr><th className="border-r border-zinc-200 bg-zinc-50 p-4">Attributes</th>{items.map((item) => <td key={item.id} className="p-4">{item.attributes.join("; ") || "No verified attributes"}</td>)}</tr>
              <tr><th className="border-t border-r border-zinc-200 bg-zinc-50 p-4">Remove</th>{items.map((item) => <td key={item.id} className="border-t border-zinc-200 p-4"><button type="button" onClick={() => remove(item.id)} className="text-xs font-bold uppercase text-red-600 hover:text-red-800">Remove</button></td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
