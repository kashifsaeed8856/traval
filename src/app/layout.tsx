import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/app/providers";
import "./globals.css";

const geist = localFont({ src: "../../public/fonts/geist-latin-variable.woff2", variable: "--font-geist-sans", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://salmansports.com")),
  title: { default: "Salman Sports | Cricket, Football & Sportswear", template: "%s | Salman Sports" },
  description: "Shop cricket equipment, football and cricket jerseys, sportswear, and custom team kits at Salman Sports. Browse product images, current prices, and available options.",
  applicationName: "Salman Sports",
  publisher: "Salman Sports",
  authors: [{ name: "Salman Sports", url: "https://salmansports.com" }],
  keywords: ["Salman Sports", "cricket equipment", "football jerseys", "cricket jerseys", "sportswear", "sports equipment Pakistan"],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Salman Sports | Cricket, Football & Sportswear",
    description: "Shop cricket equipment, football and cricket jerseys, sportswear, and custom team kits at Salman Sports.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Salman Sports | Cricket, Football & Sportswear",
    description: "Shop cricket equipment, football and cricket jerseys, sportswear, and custom team kits at Salman Sports.",
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en-PK" suppressHydrationWarning><body suppressHydrationWarning className={`${geist.variable} min-h-screen antialiased`}><Providers>{children}</Providers></body></html>;
}
