import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CompareItem {
  id: string;
  title: string;
  image: string;
  href: string;
  category: string;
  price: number | null;
  sku?: string;
  attributes: string[];
}

interface CompareState {
  items: CompareItem[];
  toggle: (item: CompareItem) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const useCompareStore = create<CompareState>()(persist((set) => ({
  items: [],
  toggle: (item) => set((state) => ({
    items: state.items.some((existing) => existing.id === item.id)
      ? state.items.filter((existing) => existing.id !== item.id)
      : [...state.items, item],
  })),
  remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  clear: () => set({ items: [] }),
}), { name: "salman-sports-compare", skipHydration: true }));
