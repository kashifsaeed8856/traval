import Link from "next/link";

interface CatalogCategoryPageProps {
  category: string;
  section: string;
  sectionHref: string;
}

export function CatalogCategoryPage({ category, section, sectionHref }: CatalogCategoryPageProps) {
  return (
    <main className="mx-auto min-h-[45vh] w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-zinc-500">
        <Link href="/" className="transition-colors hover:text-red-600">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href={sectionHref} className="transition-colors hover:text-red-600">{section}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-semibold text-black">{category}</span>
      </nav>
      <section className="mt-10 border-b border-zinc-200 pb-8 sm:mt-14 sm:pb-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-600">Salman Sports</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">{category}</h1>
      </section>
    </main>
  );
}
