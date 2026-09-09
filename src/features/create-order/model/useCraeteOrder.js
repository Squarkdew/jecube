import { createOrder } from "@/entities/order/api/order.api";
import { useState } from "react";

export function useCreateOrder() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const create = async (data) => {
    try {
      setIsLoading(true);
      setError(null);

      const order = await createOrder(data);

      return order;
    } catch (e) {
      setError(e);

      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    create,
    isLoading,
    error,
  };
}
