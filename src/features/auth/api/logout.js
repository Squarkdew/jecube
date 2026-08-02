import { http } from "@/shared/api/http";

export async function logout() {
  const { data } = await http.post("/auth/logout");

  return data;
}
