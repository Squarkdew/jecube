import React, { useState } from "react";
import cls from "./AddToCartButton.module.scss";
import { useAddToCart } from "../model/useAddToCart";
import Loading from "@/shared/ui/loading/Loading";
import { useInitCart } from "@/entities/cart/model/useInitCart";

export default function AddToCartButton({ variantId, disabled = false }) {
  const [loading, setLoading] = useState(false);

  const addToCart = useAddToCart();

  const handleAdd = async () => {
    if (loading) return;

    try {
      setLoading(true);
      await addToCart(variantId);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cls.addButton}>
      {!disabled ? (
        <button
          className={cls.button}
          onClick={handleAdd}
          disabled={disabled}
          style={{}}
        >
          {loading ? <Loading size="24px" color="#fff" /> : "Add to bag"}
        </button>
      ) : (
        <button className={cls.skeletonBtn}>
          <Loading size="24px" color="#fff" />
        </button>
      )}
    </div>
  );
}
