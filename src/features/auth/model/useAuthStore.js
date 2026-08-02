import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  isAuth: false,
  isAuthChecking: true,

  setUser: (user) =>
    set({
      user,
      isAuth: true,
      isAuthChecking: false,
    }),

  finishChecking: () =>
    set({
      isAuthChecking: false,
    }),

  logout: () => {
    localStorage.removeItem("token");

    set({
      user: null,
      isAuth: false,
      isAuthChecking: false,
    });
  },
}));
