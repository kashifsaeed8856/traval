import type { Metadata } from "next";
import { SportswearManufacturersContent } from "@/components/shared/SportswearManufacturersContent";

export const metadata: Metadata = {
  title: { absolute: "Custom Kits | Salman Sports" },
  description: "Create custom sportswear, gym wear, and team kits with Salman Sports, a sportswear manufacturer in Lahore, Pakistan.",
  alternates: { canonical: "/custom-kits/" },
};

export default function CustomKitsPage() {
  return <SportswearManufacturersContent />;
}
