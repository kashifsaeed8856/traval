import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sports News", description: "Latest sports news and updates from Salman Sports.", robots: { index: false, follow: true } };

export default function NewsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">News</h1></main>;
}
