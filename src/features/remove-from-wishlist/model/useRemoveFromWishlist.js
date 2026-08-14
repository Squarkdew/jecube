import { localWishlistApi } from "@/entities/wishlist/api/localWishlist.api";
import { remoteWishlistApi } from "@/entities/wishlist/api/remoteWishlist.api";
import { useWishlistStore } from "@/entities/wishlist/model/useWishlistStore";
import { useAuthStore } from "@/features/auth/model/useAuthStore";

export function useRemoveFromWishlist() {
  const isAuth = useAuthStore((s) => s.isAuth);
  const removeItem = useWishlistStore((s) => s.removeItem);
  const addItem = useWishlistStore((s) => s.addItem);

  return async (variantId) => {
    removeItem(variantId);

    if (isAuth) {
      try {
        await remoteWishlistApi.removeFromWishlist(variantId);
      } catch (e) {
        addItem(variantId);
        throw e;
      }
    } else {
      localWishlistApi.removeId(variantId);
    }
  };
}
