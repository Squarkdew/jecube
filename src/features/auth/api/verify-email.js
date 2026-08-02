import { http } from "@/shared/api/http";

export async function VerifyEmail(data) {
  const { data: response } = await http.post("/auth/verify-email", data);

  return response;
}
