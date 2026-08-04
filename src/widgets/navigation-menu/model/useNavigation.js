import { create } from "zustand";

export const useMenuNavigation = create((set) => ({
  screen: "categories",
  category: null,
  gender: null,

  openCategory: (category) =>
    set({
      category,
      screen: "gender",
    }),

  openGender: (gender) =>
    set({
      gender,
      screen: "types",
    }),

  back: () =>
    set((state) => {
      if (state.screen === "types") {
        return {
          gender: null,
          screen: "gender",
        };
      }

      if (state.screen === "gender") {
        return {
          category: null,
          screen: "categories",
        };
      }

      return {};
    }),

  reset: () =>
    set({
      category: null,
      gender: null,
      screen: "categories",
    }),
}));
