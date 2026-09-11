import { http } from "@/shared/api/http";

export async function getProducts(params = {}) {
  const { data } = await http.get("/products", { params });

  return data;
}

export async function getProductBySlug(slug) {
  const { data } = await http.get(`/products/slug/${slug}`);

  return data;
}

export const searchApi = {
  search: (query, signal) =>
    http
      .get("/products/search", { params: { q: query }, signal })
      .then((r) => r.data),
};
