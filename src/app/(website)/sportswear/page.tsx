import type { Metadata } from "next";
import { SportsCategoryFrame } from "@/components/shared/SportsCategoryFrame";

export const metadata: Metadata = {
  title: "Sportswear",
  description: "Explore cricket, football, PSL, IPL, basketball, and other team jerseys at Salman Sports.",
  alternates: { canonical: "/sportswear" },
};

export default function SportswearPage() {
  return <SportsCategoryFrame title="Sportswear" />;
}
