import { create } from "zustand";

export const useCartStore = create((set) => ({
  items: [],
  isLoading: false,
  isInitialized: false,

  setItems: (items) =>
    set({
      items,
      isInitialized: true,
    }),

  addItem: (variantId, quantity = 1) =>
    set((state) => {
      const existing = state.items.find((item) => item.id === variantId);

      if (existing) {
        return {
          items: state.items.map((item) =>
            item.id === variantId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }

      return {
        items: [...state.items, { id: variantId, quantity }],
      };
    }),

  removeItem: (variantId) =>
    set((state) => {
      const existing = state.items.find((item) => item.id === variantId);

      if (!existing) {
        return state;
      }

      if (existing.quantity <= 1) {
        return {
          items: state.items.filter((item) => item.id !== variantId),
        };
      }

      return {
        items: state.items.map((item) =>
          item.id === variantId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        ),
      };
    }),

  clear: () =>
    set({
      items: [],
    }),

  setLoading: (isLoading) =>
    set({
      isLoading,
    }),
}));
