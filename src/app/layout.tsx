import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/app/providers";
import { InitialLoadingOverlay } from "@/components/layout/InitialLoadingOverlay";
import { canonicalSiteUrl, isIndexableDeployment } from "@/lib/site-seo";
import "./globals.css";

const geist = localFont({ src: "../../public/fonts/geist-latin-variable.woff2", variable: "--font-geist-sans", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSiteUrl),
  title: { default: "Salman Sports | Cricket, Football & Sportswear", template: "%s | Salman Sports" },
  description: "Shop cricket equipment, football and cricket jerseys, teamwear, and custom kits in Pakistan. Explore products, prices, and options at Salman Sports.",
  applicationName: "Salman Sports",
  publisher: "Salman Sports",
  authors: [{ name: "Salman Sports", url: "https://salmansports.com" }],
  keywords: ["Salman Sports", "cricket equipment", "football jerseys", "cricket jerseys", "sportswear", "sports equipment Pakistan"],
  robots: { index: isIndexableDeployment, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Salman Sports | Cricket, Football & Sportswear",
    description: "Shop cricket equipment, football and cricket jerseys, teamwear, and custom kits in Pakistan. Explore products, prices, and options at Salman Sports.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Salman Sports | Cricket, Football & Sportswear",
    description: "Shop cricket equipment, football and cricket jerseys, teamwear, and custom kits in Pakistan. Explore products, prices, and options at Salman Sports.",
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en-PK" suppressHydrationWarning><body suppressHydrationWarning className={`${geist.variable} min-h-screen antialiased`}><InitialLoadingOverlay /><Providers>{children}</Providers></body></html>;
}
