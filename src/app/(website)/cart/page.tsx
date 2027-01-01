import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart/CartPageContent";

export const metadata: Metadata = {
  title: "Shopping Cart | Salman Sports",
  description: "Review your Salman Sports products, update quantities, and continue to checkout.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return <CartPageContent />;
}
