import type { Metadata } from "next";

export const metadata: Metadata = { title: "Players", description: "Player profiles and sports information from Salman Sports.", robots: { index: false, follow: true } };

export default function PlayersPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Players</h1></main>;
}
