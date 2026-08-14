import { create } from "zustand";

export const useWishlistStore = create((set) => ({
  ids: [],
  items: [],

  isLoading: false,
  isInitialized: false,

  setWishlist: (items) =>
    set({
      items,
      ids: items.map((item) => Number(item.id)),
      isInitialized: true,
    }),

  addId: (variantId) =>
    set((state) => ({
      ids: [...state.ids, Number(variantId)],
    })),

  addItem: (item) =>
    set((state) => ({
      ids: [...state.ids, Number(item.id)],
      items: [...state.items, item],
    })),
  removeItem: (variantId) =>
    set((state) => ({
      ids: state.ids.filter((id) => id !== Number(variantId)),
      items: state.items.filter(
        (item) => Number(item.id) !== Number(variantId)
      ),
    })),

  setLoading: (isLoading) => set({ isLoading }),
}));
