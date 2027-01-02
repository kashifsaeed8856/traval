import type { Metadata } from "next";
import { SportswearManufacturersContent } from "@/components/shared/SportswearManufacturersContent";

export const metadata: Metadata = {
  title: { absolute: "Sportswear Manufacturers in Pakistan | Salman Sports" },
  description: "Salman Sports is a Lahore-based sportswear manufacturer and exporter offering custom sportswear, gym wear, and team wear.",
  alternates: { canonical: "/sportswear" },
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Sportswear Manufacturers in Pakistan | Salman Sports",
    description: "Custom sportswear, gym wear, and team wear manufacturing from Salman Sports in Lahore, Pakistan.",
    url: "/sportswear",
  },
};

export default function SportswearPage() {
  return <SportswearManufacturersContent />;
}
