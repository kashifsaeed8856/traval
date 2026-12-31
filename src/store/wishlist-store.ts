import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistItem {
  id: string;
  title: string;
  image: string;
  href: string;
}

interface WishlistState {
  items: WishlistItem[];
  toggle: (item: WishlistItem) => void;
  remove: (id: string) => void;
}

export const useWishlistStore = create<WishlistState>()(persist((set) => ({
  items: [],
  toggle: (item) => set((state) => ({
    items: state.items.some((saved) => saved.id === item.id)
      ? state.items.filter((saved) => saved.id !== item.id)
      : [...state.items, item],
  })),
  remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
}), {
  name: "salman-sports-wishlist",
  skipHydration: true,
}));
