import type { Metadata } from "next";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: { absolute: "Sportswear & Team Jerseys in Pakistan | Salman Sports" },
  description: "Shop cricket, football, PSL, IPL, basketball, and international team jerseys at Salman Sports. Browse current prices and available sizes.",
  alternates: { canonical: "/sportswear" },
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Sportswear & Team Jerseys in Pakistan | Salman Sports",
    description: "Shop cricket, football, PSL, IPL, basketball, and international team jerseys at Salman Sports.",
    url: "/sportswear",
  },
};

export default function SportswearPage() {
  return <SportsCategoryFrame title="Sportswear" />;
}
