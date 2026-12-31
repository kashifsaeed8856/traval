import type { Metadata } from "next";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { SportsCategories } from "@/components/home/SportsCategories";
import { PremiumSportswear } from "@/components/home/PremiumSportswear";
import { BestSellerHotProducts } from "@/components/home/BestSellerHotProducts";
import { Specifications } from "@/components/home/Specifications";
import { CustomerTestimonials } from "@/components/home/CustomerTestimonials";

export const metadata: Metadata = {
  title: { absolute: "Salman Sports | Premium Sportswear & Custom Kits" },
  description: "Discover premium football and cricket shirts, sportswear and custom kits from Salman Sports.",
};

export default function HomePage() {
  return (
    <main>
      <HeroCarousel />
      <SportsCategories />
      <PremiumSportswear />
      <BestSellerHotProducts />
      <Specifications />
      <CustomerTestimonials />
    </main>
  );
}
