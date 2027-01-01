import type { HomeProduct } from "@/lib/home-products";
import { formatPKR } from "@/lib/price-format";

export function Price({ product, className = "" }: { product: Pick<HomeProduct, "price" | "sourceVerified" | "regularPrice" | "salePrice">; className?: string }) {
  if (!product.sourceVerified || typeof product.price !== "number" || product.price <= 0) {
    return <span className={className}>Price requires verification</span>;
  }
  const isSale = typeof product.salePrice === "number" && typeof product.regularPrice === "number" && product.salePrice < product.regularPrice;
  return isSale ? <span className={className}><del className="mr-1.5 text-zinc-400">{formatPKR(product.regularPrice!)}</del><span className="font-semibold text-red-600">{formatPKR(product.salePrice!)}</span></span> : <span className={className}>{formatPKR(product.price)}</span>;
}
