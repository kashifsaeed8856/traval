import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sports Fixtures", description: "Upcoming sports fixtures and match schedules from Salman Sports.", robots: { index: false, follow: true } };

export default function FixturesPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Fixtures</h1></main>;
}
