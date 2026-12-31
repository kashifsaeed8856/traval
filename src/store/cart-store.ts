import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  title: string;
  image: string;
  href: string;
  quantity: number;
  price?: number;
}

interface CartState {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">) => void;
  remove: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(persist((set) => ({
  items: [],
  add: (item) => set((state) => {
    const existing = state.items.find((cartItem) => cartItem.id === item.id);
    return {
      items: existing
        ? state.items.map((cartItem) => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
        : [...state.items, { ...item, quantity: 1 }],
    };
  }),
  remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  setQuantity: (id, quantity) => set((state) => ({
    items: quantity < 1
      ? state.items.filter((item) => item.id !== id)
      : state.items.map((item) => item.id === id ? { ...item, quantity } : item),
  })),
  clear: () => set({ items: [] }),
}), { name: "salman-sports-cart", skipHydration: true }));
