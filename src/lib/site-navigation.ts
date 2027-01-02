import { catalogCategories } from "@/lib/catalog-categories";

export interface NavigationLink {
  label: string;
  href: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
  items?: NavigationLink[];
}

export function isNavigationItemActive(item: NavigationItem, pathname: string): boolean {
  const matchesPath = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const alternatePaths: Record<string, string[]> = {
    football: ["/football"],
    cricket: ["/cricket"],
  };

  return Boolean(
    (item.href && matchesPath(item.href)) ||
      alternatePaths[item.id]?.some(matchesPath),
  );
}

export const navigationItems: NavigationItem[] = [
  {
    id: "sports",
    label: "Sports",
    href: "/sports",
    items: catalogCategories.sports.map(({ label, slug }) => ({ label, href: `/product-category/${slug}` })),
  },
  {
    id: "sportswear",
    label: "Sportswear",
    items: catalogCategories.sportswear
      .filter(({ slug }) => slug !== "champions-trophy" && slug !== "fifa-wc-jerseys")
      .map(({ label, slug }) => ({ label: slug === "psl-jerseys" ? "PSL" : label, href: `/product-category/${slug}` })),
  },
  { id: "football", label: "Football", href: "/product-category/football" },
  { id: "cricket", label: "Cricket", href: "/product-category/cricket" },
  {
    id: "casual",
    label: "Casual",
    href: "/casual",
    items: catalogCategories.casual.map(({ label, slug }) => ({ label, href: `/product-category/${slug}` })),
  },
  { id: "custom-kits", label: "Custom kits", href: "/product-category/customized" },
];

const searchCandidates = navigationItems.flatMap((item) => item.items ?? (item.href ? [{ label: item.label, href: item.href }] : []));
export const searchableNavigationLinks: NavigationLink[] = [
  ...new Map(searchCandidates.map((link) => [`${link.label}-${link.href}`, link])).values(),
];

