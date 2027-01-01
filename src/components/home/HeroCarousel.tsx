"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Globe2, PackageCheck, RotateCcw, ShoppingBag, Shirt } from "lucide-react";

const leftJerseys = [
  { src: "/images/fc-barcelona-1.webp", alt: "Barcelona home football shirt" },
  { src: "/images/fc-barcelona-2.jpg", alt: "White football shirt" },
  { src: "/images/fc-barcelona-3.jpg", alt: "Green Pakistan cricket shirt" },
];

const rightJerseys = [
  { src: "/images/fc-barcelona-4.jpg", alt: "Blue custom team shirt" },
  { src: "/images/fc-barcelona-5.jpg", alt: "Red Manchester football shirt" },
  { src: "/images/fc-barcelona-6.jpg", alt: "Red and white football shirt" },
];

const leftPositions = [
  "left-[12%] top-[12%] z-10 rotate-[-8deg]",
  "left-[40%] top-[30%] z-20 rotate-[5deg]",
  "left-[68%] top-[48%] z-30 rotate-[-4deg]",
];

const rightPositions = [
  "right-[78%] top-[48%] z-30 rotate-[4deg]",
  "right-[50%] top-[30%] z-20 rotate-[-5deg]",
  "right-[22%] top-[12%] z-10 rotate-[8deg]",
];

const mobileCardRotations = [
  "rotate-[-7deg]",
  "rotate-[3deg]",
  "rotate-[-4deg]",
  "rotate-[6deg]",
  "rotate-[-3deg]",
  "rotate-[4deg]",
];

const trustItems = [
  "Premium fan quality",
  "Custom name & number",
  "Fast in-stock delivery",
];

const serviceItems = [
  { icon: PackageCheck, title: "In-stock delivery", detail: "2–3 working days" },
  { icon: Shirt, title: "Customized orders", detail: "6–7 working days" },
  { icon: Globe2, title: "International orders", detail: "4–10 working days" },
  { icon: RotateCcw, title: "Faulty item returns", detail: "Report within 28 days" },
];

function JerseyCard({ image, index, position, reducedMotion, badge, style }: {
  image: { src: string; alt: string };
  index: number;
  position?: string;
  reducedMotion: boolean;
  badge?: string;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 18, rotate: 0 }}
      animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -4, 0] }}
      transition={{
        opacity: { duration: reducedMotion ? 0.01 : 0.5, delay: reducedMotion ? 0 : index * 0.08 },
        y: reducedMotion ? { duration: 0.01 } : { duration: 4.2 + (index % 3) * 0.35, delay: index * 0.08, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.045, zIndex: 40, transition: { duration: 0.22 } }}
      className={`group pointer-events-auto overflow-visible ${position ?? ""}`}
      style={style}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[18px] border border-white/85 bg-white shadow-[0_20px_48px_rgba(0,0,0,0.42),0_0_22px_rgba(239,51,64,0.08)]">
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 28vw, (max-width: 1279px) 18vw, 12vw" className="scale-[1.2] object-contain p-2 transition-transform duration-500 group-hover:scale-[1.24] sm:p-3" />
      </div>
      {badge && <span className="absolute -bottom-2 left-1/2 z-50 -translate-x-1/2 -rotate-2 bg-[#ef3340] px-3 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white shadow-md sm:px-3.5 sm:text-[10px]">{badge}</span>}
    </motion.div>
  );
}

function HeroCopy({ reducedMotion, part = "all" }: { reducedMotion: boolean; part?: "all" | "intro" | "footer" }) {
  const showIntro = part !== "footer";
  const showFooter = part !== "intro";

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1], delay: reducedMotion ? 0 : 0.1 }}
      className="relative z-10 mx-auto flex w-full max-w-[620px] flex-col items-center px-5 text-center lg:px-0"
    >
      {showIntro && <>
      <p className="text-[9px] font-black uppercase tracking-[0.27em] text-[#ef3340] sm:text-[11px] sm:tracking-[0.34em]">Football, cricket &amp; custom shirts in Pakistan</p>
      <h1 className="mt-2 flex flex-col items-center leading-[0.88] text-white">
        <span className="flex items-baseline gap-2 whitespace-nowrap font-black tracking-[-0.055em] sm:gap-3" style={{ fontFamily: 'Impact, "Arial Narrow", sans-serif', fontSize: "clamp(2.5rem, 5.1vw, 5.2rem)" }}>
          <span className="tracking-[0.015em]">26/27</span>
          <span className="font-normal tracking-[-0.025em] text-transparent" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,.94)" }}>SEASON</span>
        </span>
        <span className="mt-1 whitespace-nowrap font-semibold tracking-[0.02em]" style={{ fontFamily: 'Anton, AvenirNextCondensed-Heavy, "Avenir Next Condensed", sans-serif-condensed, "Arial Narrow", Impact, sans-serif', fontSize: "clamp(3.26rem, 7vw, 135px)", fontWeight: 600, lineHeight: "clamp(3.08rem, 6.5vw, 126px)", color: "#fff", wordSpacing: "0.04em" }}>NEW STOCK</span>
      </h1>
      <div className="mt-3 bg-[#080808] px-5 py-1.5 sm:mt-4 sm:px-7 sm:py-2">
        <p className="text-sm font-black uppercase italic tracking-[0.32em] text-white sm:text-lg sm:tracking-[0.38em]">Has arrived</p>
      </div>
      </>}

      {showFooter && <>
      <p className="mt-3 hidden text-[9px] font-bold uppercase tracking-[0.23em] text-zinc-300 sm:mt-4 sm:text-[10px] sm:tracking-[0.28em] lg:block">
        Football <span className="mx-1 text-[#ef3340]">•</span> Cricket <span className="mx-1 text-[#ef3340]">•</span> Custom kits
      </p>

      <div className="mt-4 grid w-full max-w-[500px] grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
        {trustItems.map((item) => (
          <div key={item} className="flex min-w-0 items-center justify-center gap-1.5 text-left sm:gap-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-full border border-white/80 text-white"><Check aria-hidden="true" className="size-3" strokeWidth={2.5} /></span>
            <span className="max-w-[105px] text-[7px] font-extrabold uppercase leading-[1.3] tracking-[0.07em] text-white sm:text-[8px]">{item}</span>
          </div>
        ))}
      </div>

        <div className="mt-5 flex flex-nowrap items-center justify-center gap-1.5 sm:mt-6 sm:gap-2.5">
          <Link href="/product-category/football" className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#ef3340] px-3 text-[10px] font-black uppercase tracking-[0.06em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#d82935] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:gap-2 sm:px-8 sm:text-xs sm:tracking-[0.08em]">
          <ShoppingBag aria-hidden="true" className="size-4" /> Shop now
        </Link>
          <Link href="/teams" className="inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-white/90 bg-transparent px-3 text-[10px] font-black uppercase tracking-[0.04em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:gap-2 sm:px-6 sm:text-xs sm:tracking-[0.06em]">
            Custom team kits
        </Link>
      </div>
      <p className="mt-3 hidden text-[8px] font-bold uppercase tracking-[0.42em] text-zinc-400 sm:mt-4 sm:text-[9px] lg:block">Only at Salman Sports</p>
      </>}
    </motion.div>
  );
}

export function HeroCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);
  const compactJerseys = [leftJerseys[0], leftJerseys[2], rightJerseys[1], rightJerseys[0], leftJerseys[1], rightJerseys[2]];

  return (
    <section aria-label="New season football, cricket and custom shirts" className="overflow-x-clip bg-[#111111] text-white">
      <div className="relative mx-auto max-w-[1920px] bg-[radial-gradient(ellipse_at_center,_rgba(55,55,55,0.5)_0%,_rgba(17,17,17,0)_58%)] px-3 pb-8 pt-7 sm:px-6 sm:pb-10 sm:pt-9 lg:h-[488px] lg:px-0 lg:py-0">
        <div aria-hidden="true" className="pointer-events-none absolute left-[4%] top-1/2 hidden size-[300px] -translate-y-1/2 rounded-full bg-[#ef3340]/[0.08] blur-[95px] lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute right-[4%] top-1/2 hidden size-[300px] -translate-y-1/2 rounded-full bg-[#ef3340]/[0.08] blur-[95px] lg:block" />
        <div className="mx-auto max-w-[720px] lg:hidden">
          <HeroCopy reducedMotion={reducedMotion} part="intro" />
        </div>

        <div aria-label="Featured jerseys. Swipe to view all six." className="mx-auto mt-5 flex w-[80vw] max-w-[600px] snap-x snap-mandatory gap-0 overflow-x-auto overscroll-x-contain pb-4 sm:mt-6 lg:hidden" role="group" style={{ scrollbarWidth: "none" }} tabIndex={0}>
          {compactJerseys.map((image, index) => (
            <JerseyCard key={image.src} image={image} index={index} position={`relative aspect-[0.84] shrink-0 snap-start ${index === 0 ? "" : "-ml-1"} ${mobileCardRotations[index]}`} reducedMotion={reducedMotion} style={{ flex: "0 0 calc((100% + 12px) / 4)" }} />
          ))}
        </div>

        <div className="relative mx-auto mt-1 max-w-[720px] lg:hidden">
          <HeroCopy reducedMotion={reducedMotion} part="footer" />
        </div>

        <div className="absolute inset-0 hidden grid-cols-[minmax(0,1fr)_minmax(500px,1.2fr)_minmax(0,1fr)] items-stretch lg:grid">
          <div className="relative min-w-0">
            {leftJerseys.map((image, index) => <JerseyCard key={image.src} image={image} index={index} position={`absolute ${leftPositions[index]} h-[clamp(160px,13vw,230px)] w-[clamp(112px,10vw,192px)]`} reducedMotion={reducedMotion} badge={index === 2 ? "Cricket" : undefined} />)}
          </div>
          <div className="flex min-w-0 items-center justify-center">
            <HeroCopy reducedMotion={reducedMotion} />
          </div>
          <div className="relative min-w-0">
            {rightJerseys.map((image, index) => <JerseyCard key={image.src} image={image} index={index + 3} position={`absolute ${rightPositions[index]} h-[clamp(160px,13vw,230px)] w-[clamp(112px,10vw,192px)]`} reducedMotion={reducedMotion} badge={index === 0 ? "Custom" : undefined} />)}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#171717]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-3 gap-y-5 px-5 py-5 sm:px-8 md:grid-cols-4 md:gap-5 lg:px-10 xl:py-4">
          {serviceItems.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-center justify-center gap-2.5 sm:gap-3">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-[#ef3340] sm:size-[18px]" strokeWidth={1.8} />
              <div className="min-w-0">
                <p className="text-[9px] font-bold leading-4 text-white sm:text-[11px]">{title}</p>
                <p className="text-[8px] leading-3.5 text-zinc-400 sm:text-[10px]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
