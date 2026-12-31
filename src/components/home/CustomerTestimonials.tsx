"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Arisha Badar",
    quote: "I've received my parcel. I just love it. Thank you for sending me this. The stuff is good, I am totally satisfied.",
    image: "/images/arisha bardar.jpg",
    alt: "Arisha Badar",
  },
  {
    name: "Muhammad Osman",
    quote: "Excellent quality and original stuff. Love the sportswear of yours.",
    image: "/images/Muhammad Osman.jpg",
    alt: "Muhammad Osman",
  },
  {
    name: "Muhammad Osman",
    quote: "Loved the quality of fabric and printing. Delivery was on time, and the jersey customization was impressive.",
    image: "/images/12-13.jpg",
    alt: "Muhammad Osman",
  },
];

export function CustomerTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const testimonial = testimonials[activeIndex];
  const showPrevious = () => setActiveIndex((index) => (index - 1 + testimonials.length) % testimonials.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % testimonials.length);

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-400 px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl bg-white px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-2 lg:px-12 lg:py-12">
        <div className="flex flex-col items-center justify-center text-center lg:border-r lg:border-[#d1d5db] lg:px-8">
          <p className="text-sm font-medium uppercase tracking-wide text-[#666]" style={{ fontFamily: "Montserrat, sans-serif" }}>
            JOIN THE SALMAN SPORTS FAMILY NOW
          </p>
          <h2 className="mt-5 max-w-xl text-[30px] font-semibold uppercase leading-[39px] text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>
            DO YOU LIKE OUR PRODUCTS? SHARE WITH YOUR FRIENDS!
          </h2>
          <p className="mt-5 text-sm text-[#242424]">
            Will be used in accordance with our <span className="font-semibold">Privacy Policy</span>
          </p>
        </div>

        <div className="relative mt-10 flex min-h-[260px] flex-col items-center justify-center px-8 text-center lg:mt-0 lg:px-12" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocus={() => setIsPaused(true)} onBlur={() => setIsPaused(false)} aria-live="polite">
          <button type="button" onClick={showPrevious} aria-label="Previous testimonial" className="absolute left-0 top-1/2 -translate-y-1/2 p-2 text-[#d5d8de] opacity-80 transition-colors hover:text-[#9ca3af] hover:opacity-100">
            <ChevronLeft aria-hidden="true" className="size-6" />
          </button>
          <Image src={testimonial.image} alt={testimonial.alt} width={88} height={88} className="size-[88px] rounded-full object-cover" />
          <p className="mt-5 max-w-xl text-base font-medium leading-6 text-[#666]" style={{ fontFamily: "Montserrat, sans-serif" }}>
            {testimonial.quote}
          </p>
          <p className="mt-5 text-base font-semibold text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>
            {testimonial.name}
          </p>
          <button type="button" onClick={showNext} aria-label="Next testimonial" className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-[#d5d8de] opacity-80 transition-colors hover:text-[#9ca3af] hover:opacity-100">
            <ChevronRight aria-hidden="true" className="size-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
