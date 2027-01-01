"use client";

import { MessageCircle, Ruler } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { ProductActionButton } from "@/components/products/ProductActionButton";
import type { HomeProduct } from "@/lib/home-products";

export function ProductPurchaseActions({ product }: { product: HomeProduct }) {
  const add = useCartStore((state) => state.add);
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const optionAttributes = useMemo(() => product.attributes?.length
    ? product.attributes.map((attribute) => ({
      ...attribute,
      options: product.attributes?.length === 1 && product.sizes?.length ? product.sizes : attribute.options,
    }))
    : product.sizes?.length ? [{ name: "Size", options: product.sizes }] : [], [product.attributes, product.sizes]);
  const chosenVariation = product.variations?.find((variation) =>
    optionAttributes.every(({ name }) => variation.attributes[name] === selection[name]),
  );
  const complete = optionAttributes.every(({ name }) => Boolean(selection[name]));
  const canAdd = product.sourceVerified && product.isPurchasable !== false && typeof product.price === "number" && (!product.requiresSelection || (complete && Boolean(chosenVariation?.available)));

  const selectOption = (attributeName: string, value: string) => {
    setSelection((current) => ({ ...current, [attributeName]: value }));
  };

  const addSelected = () => {
    if (!canAdd) return;
    const chosen = optionAttributes.map(({ name }) => `${name}: ${selection[name]}`).join(" · ");
    const price = chosenVariation?.price ?? product.price;
    if (typeof price !== "number") return;
    add({
      id: optionAttributes.length ? `${product.slug}:${optionAttributes.map(({ name }) => selection[name]).join("|")}` : product.slug,
      title: chosen ? `${product.name} — ${chosen}` : product.name,
      image: product.image,
      href: `/product/${product.slug}`,
      price,
    });
    for (let index = 1; index < quantity; index += 1) {
      add({
        id: optionAttributes.length ? `${product.slug}:${optionAttributes.map(({ name }) => selection[name]).join("|")}` : product.slug,
        title: chosen ? `${product.name} — ${chosen}` : product.name,
        image: product.image,
        href: `/product/${product.slug}`,
        price,
      });
    }
  };

  return (
    <div className="mt-7">
      <div className="mb-5 w-fit max-w-full border border-zinc-200 bg-white px-3 py-2 shadow-[0_5px_20px_rgba(0,0,0,0.06)]">
        <a href="https://wa.link/nx3dft" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 transition-colors hover:text-red-600"><MessageCircle aria-hidden="true" className="size-4 text-green-600" />For International &amp; Customized Orders</a>
        <div className="mt-0.5 overflow-hidden">
          <Image src="/images/downloadsss.png" alt="Delivering in Pakistan, United Kingdom, Australia, Canada, South Africa, United States, United Arab Emirates, and Saudi Arabia. For other countries, contact us by email or WhatsApp." width={600} height={160} className="-my-[5.83%] block h-auto w-[min(100%,600px)]" />
        </div>
      </div>
      {optionAttributes.length > 0 ? <div className="grid gap-5">{optionAttributes.map(({ name, options }) => (
        <fieldset key={name}>
          <legend className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-900">{name} <span className="font-normal normal-case tracking-normal text-zinc-500">{selection[name] || "Choose an option"}</span></legend>
          {optionAttributes.length === 1 ? <div className="flex flex-wrap gap-2">{options.map((option) => {
            const available = !product.variations?.length || product.variations.some((variation) => variation.available && variation.attributes[name] === option);
            return <button key={option} type="button" disabled={!available} aria-pressed={selection[name] === option} onClick={() => selectOption(name, option)} className={`min-h-10 min-w-11 border px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${selection[name] === option ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-300 text-zinc-800 hover:border-zinc-900"}`}>{option}</button>;
          })}</div> : <select aria-label={name} value={selection[name] ?? ""} onChange={(event) => selectOption(name, event.target.value)} className="h-11 min-w-48 border border-zinc-300 bg-white px-3 text-sm text-zinc-900"><option value="">Choose {name.toLowerCase()}</option>{options.map((option) => {
            const available = !product.variations?.length || product.variations.some((variation) => variation.available && variation.attributes[name] === option && optionAttributes.every((other) => other.name === name || !selection[other.name] || variation.attributes[other.name] === selection[other.name]));
            return <option key={option} value={option} disabled={!available}>{option}{available ? "" : " (unavailable)"}</option>;
          })}</select>}
        </fieldset>
      ))}</div> : product.requiresSelection ? <p className="mb-4 max-w-lg text-sm leading-6 text-zinc-600">Source options need review. Contact the store to confirm the required selections before ordering.</p> : null}
      {optionAttributes.length > 0 && Object.keys(selection).length > 0 && <button type="button" onClick={() => setSelection({})} className="mt-3 text-xs font-semibold text-zinc-500 underline underline-offset-4 hover:text-red-600">Clear selections</button>}
      <div className="mt-6 border-t border-zinc-300 pt-6">
        <div className="flex flex-wrap items-center gap-6">
          <div role="group" aria-label="Quantity" className="inline-flex h-10 items-center overflow-hidden rounded-full border border-zinc-300 text-zinc-700">
            <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="grid h-full w-8 place-items-center text-xl leading-none transition-colors hover:bg-red-600 hover:text-white focus-visible:bg-red-600 focus-visible:text-white disabled:text-zinc-400">−</button>
            <input aria-label="Quantity" type="number" min={1} max={20} value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(20, Number(event.target.value) || 1)))} className="h-full w-10 appearance-none border-x border-zinc-300 bg-transparent text-center text-sm outline-none transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white focus:border-red-600 focus:bg-red-600 focus:text-white [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
            <button type="button" aria-label="Increase quantity" disabled={quantity >= 20} onClick={() => setQuantity((current) => Math.min(20, current + 1))} className="grid h-full w-8 place-items-center text-xl leading-none transition-colors hover:bg-red-600 hover:text-white focus-visible:bg-red-600 focus-visible:text-white disabled:text-zinc-400">+</button>
          </div>
          <ProductActionButton label="Add to Cart" disabled={!canAdd} onClick={addSelected} className="inline-flex min-h-12 w-[190px] items-center justify-center rounded-full bg-red-600 px-8 text-sm font-bold uppercase text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-red-300 disabled:hover:bg-red-300" />
        </div>
        {optionAttributes.length > 0 && <button type="button" onClick={() => setSizeGuideOpen(true)} className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-zinc-950 transition-colors hover:text-[#5796d2]"><Ruler aria-hidden="true" className="size-4 -rotate-12" />Size Guide</button>}
      </div>
      {sizeGuideOpen && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/55 p-4" onClick={() => setSizeGuideOpen(false)}>
        <section role="dialog" aria-modal="true" aria-labelledby="product-size-guide-title" className="w-full max-w-lg bg-white p-5 shadow-2xl sm:p-7" onClick={(event) => event.stopPropagation()}>
          <div className="flex items-start justify-between gap-5">
            <div><h2 id="product-size-guide-title" className="text-xl font-semibold text-zinc-950">Size Guide</h2><p className="mt-1 text-sm text-zinc-500">Available sizes for {product.name}</p></div>
            <button type="button" aria-label="Close size guide" onClick={() => setSizeGuideOpen(false)} className="grid size-9 shrink-0 place-items-center border border-zinc-200 text-xl leading-none text-zinc-600 hover:text-zinc-950">×</button>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">{optionAttributes.flatMap(({ name, options }) => options.map((option) => <button key={`${name}-${option}`} type="button" onClick={() => { selectOption(name, option); setSizeGuideOpen(false); }} className={`min-h-10 border px-2 text-xs font-semibold transition-colors ${selection[name] === option ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-300 text-zinc-800 hover:border-zinc-900"}`}>{option}</button>))}</div>
          <p className="mt-4 text-xs leading-5 text-zinc-500">Choose a size to select it for your order. Contact us on WhatsApp if you need help with sizing.</p>
        </section>
      </div>}
    </div>
  );
}
