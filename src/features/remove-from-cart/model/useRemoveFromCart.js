import { localCartApi } from "@/entities/cart/api/localCart.api";
import { remoteCartApi } from "@/entities/cart/api/remoteCart.api";
import { useCartStore } from "@/entities/cart/model/useCartStore";
import { useAuthStore } from "@/features/auth/model/useAuthStore";

export function useRemoveFromCart() {
  const isAuth = useAuthStore((s) => s.isAuth);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);

  return async (variantId) => {
    if (isAuth) {
      try {
        await remoteCartApi.removeFromCart(variantId);
        removeItem(variantId);
      } catch (e) {
        throw e;
      }
    } else {
      localCartApi.remove(variantId);
      removeItem(variantId);
    }
  };
}
