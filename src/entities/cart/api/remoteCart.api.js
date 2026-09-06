import { http } from "@/shared/api/http";

export const remoteCartApi = {
  getCart: () => http.get("/cart").then((r) => r.data),

  addToCart: (variantId) => http.post(`/cart/${variantId}`).then((r) => r.data),

  removeFromCart: (variantId) =>
    http.delete(`/cart/${variantId}`).then((r) => r.data),

  syncLocalCart: (items) =>
    http.post("/cart/sync", { items }).then((r) => r.data),

  getGuestCart: (items) =>
    http.post("/cart/guest", { items }).then((r) => r.data),
};
