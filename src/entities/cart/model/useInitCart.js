import { useEffect } from "react";

import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { useCartStore } from "./useCartStore";

import { localCartApi } from "../api/localCart.api";
import { remoteCartApi } from "../api/remoteCart.api";

export const useInitCart = () => {
  const isAuth = useAuthStore((state) => state.isAuth);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);

  const setItems = useCartStore((state) => state.setItems);
  const setLoading = useCartStore((state) => state.setLoading);

  useEffect(() => {
    if (isAuthChecking) return;

    const init = async () => {
      setLoading(true);

      try {
        const localItems = localCartApi.get();

        if (isAuth) {
          const items = localItems.length
            ? await remoteCartApi.syncLocalCart(localItems)
            : await remoteCartApi.getCart();

          setItems(items);

          if (localItems.length) {
            localCartApi.clear();
          }
        } else {
          if (!localItems.length) {
            setItems([]);
            return;
          }

          const items = await remoteCartApi.getGuestCart(localItems);

          setItems(items);
        }
      } catch (error) {
        console.error("CART INIT ERROR:", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [isAuth, isAuthChecking, setItems, setLoading]);
};
