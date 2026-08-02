import { http } from "@/shared/api/http";

export async function getMe() {
  const { data } = await http.get("/auth/me");

  return data;
}
