import { http } from "@/shared/api/http";

export const remoteWishlistApi = {
  getWishlist: () => http.get("/wishlist").then((r) => r.data),

  addToWishlist: (variantId) => http.post(`/wishlist/${variantId}`),

  removeFromWishlist: (variantId) => http.delete(`/wishlist/${variantId}`),

  // merge гостевого вишлиста в аккаунт при логине
  syncLocalWishlist: (ids) =>
    http.post("/wishlist/sync", { ids }).then((r) => r.data),

  getGuestWishlist: (ids) =>
    http.post("/wishlist/guest", { ids }).then((r) => r.data),
};
