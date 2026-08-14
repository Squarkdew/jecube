import { http } from "@/shared/api/http";

export async function getProducts(params = {}) {
  const { data } = await http.get("/products", { params });

  return data;
}

export async function getProductBySlug(slug) {
  const { data } = await http.get(`/products/slug/${slug}`);

  return data;
}

export async function getGuestWishlist(ids) {
  const { data } = await http.post(`/wishlist/guest`, { ids });

  return data;
}
