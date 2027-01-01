import type { Metadata } from "next";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { SportsCategories } from "@/components/home/SportsCategories";
import { PremiumSportswear } from "@/components/home/PremiumSportswear";
import { BestSellerHotProducts } from "@/components/home/BestSellerHotProducts";
import { Specifications } from "@/components/home/Specifications";
import { CustomerTestimonials } from "@/components/home/CustomerTestimonials";

export const metadata: Metadata = {
  title: { absolute: "Salman Sports | Cricket Gear, Football Jerseys & Sportswear" },
  description: "Shop cricket equipment, football and cricket jerseys, teamwear, and custom kits at Salman Sports. Browse product images, current prices, and available options.",
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Salman Sports | Cricket Gear, Football Jerseys & Sportswear",
    description: "Shop cricket equipment, football and cricket jerseys, teamwear, and custom kits at Salman Sports.",
    url: "/",
  },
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
