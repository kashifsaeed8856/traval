"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";

export function ProductImageGallery({ images, thumbnails, name, initialIndex = 0 }: { images: readonly string[]; thumbnails?: readonly string[]; name: string; initialIndex?: number }) {
  const gallery = [...new Set(images.filter(Boolean))];
  const [activeIndex, setActiveIndex] = useState(Math.min(initialIndex, Math.max(0, gallery.length - 1)));
  const [zoomOpen, setZoomOpen] = useState(false);
  const activeImage = gallery[activeIndex];

  if (!activeImage) return <div className="grid aspect-[4/5] place-items-center bg-zinc-50 text-sm text-zinc-500">Product image unavailable</div>;

  const move = (direction: -1 | 1) => setActiveIndex((index) => (index + direction + gallery.length) % gallery.length);

  return (
    <div className="min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden border border-zinc-200 bg-white">
        <Image src={activeImage} alt={`${name} image ${activeIndex + 1}`} fill priority sizes="(max-width: 1023px) 90vw, 42vw" className="object-contain p-5 sm:p-8" />
        <button type="button" aria-label="Zoom product image" onClick={() => setZoomOpen(true)} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-zinc-900/85 text-white shadow-sm transition-colors hover:bg-red-600"><Search aria-hidden="true" className="size-4" /></button>
        {gallery.length > 1 && <>
          <button type="button" aria-label="Previous product image" onClick={() => move(-1)} className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center border border-zinc-200 bg-white/90 text-zinc-700 transition-colors hover:text-red-600"><ChevronLeft aria-hidden="true" className="size-5" /></button>
          <button type="button" aria-label="Next product image" onClick={() => move(1)} className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center border border-zinc-200 bg-white/90 text-zinc-700 transition-colors hover:text-red-600"><ChevronRight aria-hidden="true" className="size-5" /></button>
        </>}
      </div>
      {gallery.length > 1 && <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {gallery.map((image, index) => <button key={image} type="button" aria-label={`Show product image ${index + 1}`} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)} className={`relative aspect-square overflow-hidden bg-white ${activeIndex === index ? "ring-1 ring-zinc-900" : "ring-1 ring-zinc-200 hover:ring-zinc-500"}`}>
          <Image src={thumbnails?.[index] ?? image} alt="" fill sizes="(max-width: 640px) 22vw, 100px" className="object-contain p-1" />
        </button>)}
      </div>}
      {zoomOpen && <div className="fixed inset-0 z-[110] grid place-items-center bg-black/90 p-4" onClick={() => setZoomOpen(false)}>
        <div className="relative h-[88vh] w-full max-w-4xl" role="dialog" aria-modal="true" aria-label={`${name} enlarged image`} onClick={(event) => event.stopPropagation()}>
          <Image src={activeImage} alt={`${name} enlarged`} fill sizes="90vw" className="object-contain" />
          <button type="button" aria-label="Close enlarged image" onClick={() => setZoomOpen(false)} className="absolute right-0 top-0 grid size-11 place-items-center bg-white text-zinc-900"><X aria-hidden="true" className="size-5" /></button>
        </div>
      </div>}
    </div>
  );
}
