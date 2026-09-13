import "nprogress/nprogress.css";
import "@/shared/styles/globals.scss";
import { BrowserRouter } from "react-router-dom";
import { Router } from "./router/router";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { getMe } from "@/entities/user/api/getMe";
import { useEffect } from "react";
import NProgress from "nprogress";
import { useInitWishlist } from "@/entities/wishlist/model/useInitWishlist";
import { useInitCart } from "@/entities/cart/model/useInitCart";
import { Analytics } from "@vercel/analytics/react";
NProgress.configure({
  showSpinner: false,
});

export function App() {
  const setUser = useAuthStore((state) => state.setUser);
  const finishChecking = useAuthStore((state) => state.finishChecking);
  useInitWishlist();
  useInitCart();

  const initAuth = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      finishChecking();
      return;
    }

    try {
      const user = await getMe();

      setUser(user);
    } catch (e) {
      finishChecking();
    }
  };

  useEffect(() => {
    initAuth();
  }, []);
  return (
    <BrowserRouter>
      <Router />
      <Analytics />
    </BrowserRouter>
  );
}
