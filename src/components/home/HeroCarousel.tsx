"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { homeHeroSlides } from "@/lib/home-hero-slides";
import type { HomeHeroSlide } from "@/lib/home-hero-slides";

const slideColors: Record<HomeHeroSlide["theme"], { color: string; heading: string }> = {
  miami: { color: "#e990af", heading: "#e990af" },
  t20: { color: "#123B22", heading: "#123B22" },
  asia: { color: "#073f32", heading: "#073f32" },
  united: { color: "#d8c54f", heading: "#9a7910" },
};
const cornerDotPositions = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 2], [2, 3],
  [3, 1], [3, 2],
  [4, 1],
] as const;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const [autoplayResetKey, setAutoplayResetKey] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const mouseStartX = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const reducedMotion = useReducedMotion();
  const slide = homeHeroSlides[activeIndex];
  const palette = slideColors[slide.theme];
  const textOffset = slide.theme === "t20" || slide.theme === "asia" ? "lg:left-[13.25%] xl:left-[13.25%]" : "lg:left-[9.75%] xl:left-[9.75%]";

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % homeHeroSlides.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoplayResetKey, isPaused]);

  const goTo = (nextIndex: number) => {
    const normalized = (nextIndex + homeHeroSlides.length) % homeHeroSlides.length;
    setDirection(normalized > activeIndex || (activeIndex === homeHeroSlides.length - 1 && normalized === 0) ? 1 : -1);
    setActiveIndex(normalized);
    setAutoplayResetKey((key) => key + 1);
  };

  return (
    <section
      aria-label="Featured Salman Sports jerseys"
      aria-roledescription="carousel"
      className="relative isolate min-h-[calc(100svh-114px)] select-none overflow-visible bg-white lg:h-[calc(100svh-114px)] lg:min-h-[640px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false); }}
      onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const startX = touchStartX.current;
        const endX = event.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (startX !== null && endX !== undefined && Math.abs(endX - startX) > 48) goTo(activeIndex + (endX < startX ? 1 : -1));
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" && event.button === 0) mouseStartX.current = event.clientX;
      }}
      onPointerUp={(event) => {
        const startX = mouseStartX.current;
        mouseStartX.current = null;
        if (startX === null) return;
        const distance = event.clientX - startX;
        if (Math.abs(distance) > 48) {
          suppressClick.current = true;
          goTo(activeIndex + (distance < 0 ? 1 : -1));
          window.setTimeout(() => { suppressClick.current = false; }, 350);
        }
      }}
      onPointerCancel={() => { mouseStartX.current = null; }}
      onDragStart={(event) => { event.preventDefault(); }}
      onClickCapture={(event) => {
        if (!suppressClick.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick.current = false;
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] right-0 hidden h-[calc(100%+120px)] w-full lg:block"
        style={{ backgroundColor: palette.color, clipPath: "polygon(65% 0, 100% 0, 80% 100%, 46% 100%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[120px] right-0 h-[calc(430px+120px)] w-full lg:hidden"
        style={{ backgroundColor: palette.color, clipPath: "polygon(38% 0, 100% 0, 80% 100%, 20% 100%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 -top-[94px] z-[1] grid h-[72px] w-[72px] grid-cols-4 grid-rows-4 gap-[6px] opacity-85"
      >
        {cornerDotPositions.map(([row, column]) => (
          <span key={`top-${row}-${column}`} className="size-3 rounded-full" style={{ backgroundColor: palette.color, gridRowStart: row, gridColumnStart: column }} />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-[1] grid h-[72px] w-[72px] grid-cols-4 grid-rows-4 gap-[6px] opacity-85"
      >
        {cornerDotPositions.map(([row, column]) => (
          <span key={`bottom-${row}-${column}`} className="size-3 rounded-full" style={{ backgroundColor: palette.color, gridRowStart: 5 - row, gridColumnStart: 5 - column }} />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-114px)] max-w-[1600px] flex-col px-4 pb-16 pt-2 sm:px-8 lg:block lg:h-full lg:min-h-0 lg:w-[80vw] lg:max-w-none lg:px-0 lg:pb-0 lg:pt-0">
        <div className={`relative z-10 order-2 mx-auto max-w-[620px] pt-1 lg:absolute lg:top-1/2 lg:order-none lg:mx-0 lg:max-w-none lg:-translate-y-1/2 lg:pt-0 ${textOffset}`}>
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              initial={{ opacity: 0, x: reducedMotion ? 0 : direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reducedMotion ? 0 : direction * -18 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.38, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
              className="text-left"
            >
              <Link href={`/products/${slide.slug}`} aria-label={`View ${slide.product}`} className="block w-fit rounded-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600">
                <h1 className="m-0 flex flex-col leading-[1.04]">
                  {slide.headingLines.map((line, index) => (
                    <span
                      key={`${slide.id}-${line}`}
                      style={{ fontFamily: '"Arial Narrow", Arial, sans-serif', color: slide.accentLine === index ? palette.heading : "#161616", wordSpacing: "normal" }}
                      className={`${index === 0 ? "text-[clamp(2.75rem,4.5vw,5.5rem)] tracking-normal" : slide.accentSize === "large" ? "mt-2 whitespace-nowrap text-[clamp(2.35rem,3.7vw,4.5rem)] tracking-normal" : "mt-2 whitespace-nowrap text-[clamp(1.95rem,3vw,3.7rem)] tracking-normal"} font-extrabold`}
                    >
                      {line}
                    </span>
                  ))}
                  <span style={{ fontFamily: 'Impact, "Arial Narrow", sans-serif', color: "#fff", WebkitTextStroke: "1px #555", wordSpacing: "0.08em" }} className="mt-3 text-[clamp(1.9rem,2.8vw,3.3rem)] font-normal tracking-[-0.01em]">{slide.year}</span>
                </h1>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative order-1 mx-auto flex h-[min(55svh,440px)] w-full items-center justify-center lg:absolute lg:left-[42%] lg:top-1/2 lg:order-none lg:mx-0 lg:block lg:h-[min(72svh,620px)] lg:w-[min(37vw,520px)] lg:-translate-y-1/2">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              initial={{ opacity: 0, x: reducedMotion ? 0 : direction * 36, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: reducedMotion ? 0 : direction * -30, scale: 0.99 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full items-center justify-center lg:block"
            >
              <Link href={`/products/${slide.slug}`} aria-label={`View ${slide.product}`} className="flex h-full w-full items-center justify-center">
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  width={600}
                  height={720}
                  preload={activeIndex === 0}
                  sizes="(max-width: 1023px) min(82vw, 440px), min(34vw, 600px)"
                  className="h-full w-auto max-w-full object-contain lg:w-full lg:max-w-full"
                />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <button type="button" aria-label="Previous featured jersey" onClick={() => goTo(activeIndex - 1)} className="absolute left-3 top-[52%] z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-zinc-200/80 bg-white/90 text-zinc-600 shadow-sm transition-colors hover:border-red-500 hover:bg-white hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:left-5 sm:size-12">
        <ChevronLeft aria-hidden="true" className="size-6 stroke-[1.8]" />
      </button>
      <button type="button" aria-label="Next featured jersey" onClick={() => goTo(activeIndex + 1)} className="absolute right-3 top-[52%] z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-zinc-200/80 bg-white/90 text-zinc-600 shadow-sm transition-colors hover:border-red-500 hover:bg-white hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 sm:right-5 sm:size-12">
        <ChevronRight aria-hidden="true" className="size-6 stroke-[1.8]" />
      </button>
    </section>
  );
}
