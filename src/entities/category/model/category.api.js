import { http } from "@/shared/api/http";

export async function getCategory(slug) {
  const { data } = await http.get(`/categories/slug/${slug}`);

  return data;
}

export async function getCategories(params = {}) {
  const { data } = await http.get(`/categories`, { params });

  return data;
}
