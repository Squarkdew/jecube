import { localWishlistApi } from "@/entities/wishlist/api/localWishlist.api";
import { remoteWishlistApi } from "@/entities/wishlist/api/remoteWishlist.api";
import { useWishlistStore } from "@/entities/wishlist/model/useWishlistStore";
import { useAuthStore } from "@/features/auth/model/useAuthStore";

export function useAddToWishlist() {
  const isAuth = useAuthStore((s) => s.isAuth);
  const addId = useWishlistStore((s) => s.addId);
  const removeItem = useWishlistStore((s) => s.removeItem);

  return async (variantId) => {
    addId(variantId);

    if (isAuth) {
      try {
        await remoteWishlistApi.addToWishlist(variantId);
      } catch (e) {
        removeItem(variantId);
        throw e;
      }
    } else {
      localWishlistApi.addId(variantId);
    }
  };
}
