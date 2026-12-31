import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Team Kits",
  description: "Request custom sports kits and teamwear tailored to your club, school, or organization.",
  alternates: { canonical: "/teams" },
};

export default function TeamsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Teams</h1></main>;
}
