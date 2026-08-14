import { useWishlistStore } from "./useWishlistStore";

export function useIsInWishlist(variantId) {
  const ids = useWishlistStore((state) => state.ids);

  return ids.includes(Number(variantId));
}
