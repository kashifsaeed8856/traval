import type { Metadata } from "next";
import { CheckoutPageContent } from "@/components/cart/CheckoutPageContent";

export const metadata: Metadata = {
  title: "Checkout | Salman Sports",
  description: "Enter your delivery details and send your Salman Sports order request for confirmation.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <CheckoutPageContent />;
}
