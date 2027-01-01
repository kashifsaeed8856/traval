import Image from "next/image";
import Link from "next/link";

const categories = [
  { label: "Football", href: "/product-category/football", image: "/images/shop/category-football.jpg", alt: "Football jersey from the Salman Sports collection" },
  { label: "cricket", href: "/product-category/cricket", image: "/images/shop/category-cricket.jpg", alt: "Cricket jersey from the Salman Sports collection" },
  { label: "PSL", href: "/product-category/psl-jerseys", image: "/images/shop/category-psl.jpg", alt: "Peshawar Zalmi PSL jersey" },
  { label: "ipl", href: "/product-category/ipl-jerseys", image: "/images/shop/category-ipl.jpg", alt: "Chennai Super Kings IPL jersey" },
  { label: "Basketball", href: "/product-category/basketball", image: "/images/shop/category-basketball.jpg", alt: "Basketball jersey" },
  { label: "ct25 jerseys", href: "/product-category/champions-trophy", image: "/images/shop/category-ct25.jpg", alt: "Afghanistan Champions Trophy cricket shirt" },
  { label: "PTI Merch", href: "/product-category/pti-merchandise", image: "/images/shop/category-pti.jpg", alt: "PTI merchandise shirt" },
  { label: "FIFA WC Jerseys", href: "/product-category/fifa-wc-jerseys", image: "/images/shop/portugal-2026-fifa-world-cup-jersey.webp", alt: "Red Portugal FIFA World Cup jersey" },
];

export function SportsCategories() {
  return (
    <section aria-label="Sports categories" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-10 lg:gap-x-7">
          {categories.map((category) => (
            <Link key={category.label} href={category.href} className="group block min-w-0 text-center">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(max-width: 639px) 46vw, (max-width: 1023px) 24vw, 20vw"
                  className={category.label === "FIFA WC Jerseys" ? "scale-[0.72] object-contain transition-transform duration-500 group-hover:scale-[0.8]" : "scale-[1.06] object-contain transition-transform duration-500 group-hover:scale-[1.14]"}
                />
              </div>
              <span className="mt-1 block text-center text-2xl font-semibold uppercase leading-[31px] text-[#242424]" style={{ fontFamily: "Montserrat, sans-serif" }}>{category.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
