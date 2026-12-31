export interface CatalogCategory {
  label: string;
  slug: string;
}

export const catalogCategories = {
  sports: [
    { label: "Batting Gloves", slug: "batting-gloves" },
    { label: "Batting Helmet", slug: "batting-helmet" },
    { label: "Batting Pads", slug: "batting-pads" },
    { label: "Hard Ball Bats", slug: "hard-ball-bats" },
    { label: "Keeping Gloves", slug: "keeping-gloves" },
    { label: "Kit Bags", slug: "kit-bags" },
  ],
  sportswear: [
    { label: "Champions Trophy Jerseys", slug: "champions-trophy" },
    { label: "FIFA WC Jerseys", slug: "fifa-wc-jerseys" },
    { label: "Cricket", slug: "cricket" },
    { label: "PSL Jerseys", slug: "psl-jerseys" },
    { label: "Football", slug: "football" },
    { label: "IPL", slug: "ipl-jerseys" },
    { label: "Big Bash League", slug: "big-bash-league" },
    { label: "Basketball", slug: "basketball" },
    { label: "Baseball", slug: "baseball" },
    { label: "Esports", slug: "esports" },
  ],
  casual: [
    { label: "PTI Merch", slug: "pti-merchandise" },
    { label: "Men", slug: "men" },
    { label: "Women", slug: "women" },
  ],
} as const satisfies Record<string, readonly CatalogCategory[]>;

export type CatalogGroup = keyof typeof catalogCategories;

export function getCatalogCategory(group: CatalogGroup, slug: string): CatalogCategory | undefined {
  return catalogCategories[group].find((category) => category.slug === slug);
}
