import type { Metadata } from "next";

export const metadata: Metadata = { title: "League Standings", description: "League standings and team rankings from Salman Sports.", robots: { index: false, follow: true } };

export default function StandingsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Standings</h1></main>;
}
