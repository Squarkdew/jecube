import { http } from "@/shared/api/http";

export async function createOrder(data) {
  const response = await http.post("/orders", data);

  return response.data;
}

export async function getMyOrders() {
  const response = await http.get("/orders");

  return response.data;
}

export async function getById(id) {
  const response = await http.get(`/orders/${id}`);

  return response.data;
}
