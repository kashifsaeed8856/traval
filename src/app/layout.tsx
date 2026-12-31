import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/app/providers";
import "./globals.css";

const geist = localFont({ src: "../../public/fonts/geist-latin-variable.woff2", variable: "--font-geist-sans", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  title: { default: "Salman Sports", template: "%s | Salman Sports" },
  description: "Shop cricket gear, football kits, sports jerseys, and custom teamwear from Salman Sports.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://salmansports.com"),
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning className={`${geist.variable} min-h-screen antialiased`}><Providers>{children}</Providers></body></html>;
}
