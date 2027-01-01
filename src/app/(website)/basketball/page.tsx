import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Basketball Jerseys & Teamwear in Pakistan | Salman Sports" },
  description: "Shop basketball jerseys at Salman Sports. Browse current prices, team designs, product images, and available size options.",
  alternates: { canonical: "/product-category/basketball" },
};

export default function BasketballPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Basketball</h1></main>;
}
