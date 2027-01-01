import { Suspense } from "react";
type MatchPageProps = { params: Promise<{ id: string }> };
async function MatchDetails({ params }: MatchPageProps) { const { id } = await params; return <main className="mx-auto w-full max-w-7xl px-6 py-16"><h1 className="text-3xl font-semibold tracking-tight">Match {id}</h1></main>; }
export default function MatchPage({ params }: MatchPageProps) { return <Suspense fallback={<main aria-busy="true" className="mx-auto min-h-[45vh] w-full max-w-7xl px-6 py-16"><div className="h-10 w-56 animate-pulse rounded bg-zinc-200" /></main>}><MatchDetails params={params} /></Suspense>; }
