import type { Metadata } from "next";
type MatchPageProps = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: MatchPageProps): Promise<Metadata> { const { id } = await params; return { title: `Match ${id}` }; }
export default async function MatchPage({ params }: MatchPageProps) { const { id } = await params; return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Match {id}</h1></main>; }
