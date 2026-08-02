import { http } from "@/shared/api/http";

export async function registerUser(data) {
  const { data: response } = await http.post("/auth/register", data);

  return response;
}
