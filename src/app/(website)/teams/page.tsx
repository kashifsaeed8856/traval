import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Custom Team Kits & Sportswear in Pakistan | Salman Sports" },
  description: "Explore custom sports kits and teamwear for clubs, schools, and organizations. Contact Salman Sports to discuss your team design.",
  alternates: { canonical: "/teams" },
  openGraph: {
    type: "website",
    siteName: "Salman Sports",
    title: "Custom Team Kits & Sportswear in Pakistan | Salman Sports",
    description: "Explore custom sports kits and teamwear for clubs, schools, and organizations.",
    url: "/teams",
  },
};

export default function TeamsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Teams</h1></main>;
}
