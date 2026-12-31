import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductPurchaseActions } from "@/components/products/ProductPurchaseActions";
import { homeProducts, getHomeProduct, formatHomePrice } from "@/lib/home-products";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return homeProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getHomeProduct(slug);
  const title = product?.name ?? "Sports Product";
  return {
    title,
    description: product
      ? `Explore ${title} from Salman Sports. Check product details and ask our team about sizing and customization.`
      : "Browse sports jerseys and custom teamwear from Salman Sports.",
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getHomeProduct(slug);
  if (!product) notFound();
  const relatedProducts = homeProducts.filter((item) => item.slug !== product.slug && item.category === product.category).slice(0, 2);

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10">
        <div className="relative flex min-h-[380px] items-center justify-center bg-[#f6f6f4] sm:min-h-[540px]">
          <Image src={product.image} alt={product.imageAlt} width={720} height={820} priority sizes="(max-width: 1023px) 90vw, 50vw" className="h-[360px] w-full object-contain p-6 sm:h-[500px]" />
        </div>
        <div className="flex flex-col justify-center">
          <Link href={product.categoryHref} className="inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-red-600"><ArrowLeft aria-hidden="true" className="size-3.5" /> {product.category}</Link>
          <h1 className="mt-5 text-3xl font-black uppercase leading-tight tracking-[-0.04em] text-zinc-950 sm:text-4xl">{product.name}</h1>
          <p className="mt-4 text-lg font-semibold text-zinc-700">{formatHomePrice(product)}</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-600">Ask our team to confirm current price, available sizes, and customization options for this design.</p>
          <ProductPurchaseActions product={product} />
          <p className="mt-4 text-xs leading-5 text-zinc-500">Variant and checkout details are not connected to an online store yet.</p>
        </div>
      </section>
      {relatedProducts.length > 0 && <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-10"><h2 className="mb-5 text-xl font-black uppercase tracking-tight">More {product.category} jerseys</h2><div className="grid grid-cols-2 gap-5">{relatedProducts.map((item) => <ProductCard key={item.slug} product={item} />)}</div></section>}
    </main>
  );
}
