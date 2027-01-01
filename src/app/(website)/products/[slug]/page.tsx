import { Suspense } from "react";
import { redirect } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

async function RedirectToProduct({ params }: PageProps): Promise<never> {
  const { slug } = await params;
  redirect(`/product/${encodeURIComponent(slug)}`);
}

export default function LegacyProductPage({ params }: PageProps) {
  return <Suspense fallback={<main aria-busy="true" className="mx-auto min-h-[45vh] max-w-7xl px-5 py-12 text-sm text-zinc-500">Opening product…</main>}><RedirectToProduct params={params} /></Suspense>;
}
