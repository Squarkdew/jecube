import { create } from "zustand";

export const useSearchStore = create((set) => ({
  isOpen: false,
  query: "",
  results: [],
  isLoading: false,

  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false, query: "", results: [] }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),

  setQuery: (query) => set({ query }),
  setResults: (results) => set({ results }),
  setLoading: (isLoading) => set({ isLoading }),
}));
