import type { Metadata } from "next";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: "Sportswear",
  description: "Shop cricket, football, PSL, IPL, basketball, and international team jerseys at Salman Sports. Browse current prices and available sizes.",
  alternates: { canonical: "/sportswear" },
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Sportswear and Team Jerseys | Salman Sports",
    description: "Shop cricket, football, PSL, IPL, basketball, and international team jerseys at Salman Sports.",
    url: "/sportswear",
  },
};

export default function SportswearPage() {
  return <SportsCategoryFrame title="Sportswear" />;
}
