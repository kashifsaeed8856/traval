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

export const navigationItems: NavigationItem[] = [
  {
    id: "sports",
    label: "Sports",
    href: "/sports",
    items: catalogCategories.sports.map(({ label, slug }) => ({ label, href: `/sports/${slug}` })),
  },
  {
    id: "sportswear",
    label: "Sportswear",
    href: "/sportswear",
    items: catalogCategories.sportswear.map(({ label, slug }) => ({ label, href: `/sportswear/${slug}` })),
  },
  { id: "football", label: "Football", href: "/football" },
  { id: "cricket", label: "Cricket", href: "/cricket" },
  {
    id: "casual",
    label: "Casual",
    href: "/casual",
    items: catalogCategories.casual.map(({ label, slug }) => ({ label, href: `/casual/${slug}` })),
  },
  { id: "custom-kits", label: "Custom kits", href: "/teams" },
];

const searchCandidates = navigationItems.flatMap((item) => item.items ?? (item.href ? [{ label: item.label, href: item.href }] : []));
export const searchableNavigationLinks: NavigationLink[] = [
  ...new Map(searchCandidates.map((link) => [`${link.label}-${link.href}`, link])).values(),
];

