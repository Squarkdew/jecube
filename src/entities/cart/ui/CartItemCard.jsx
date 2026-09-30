import React, { useState } from "react";
import cls from "./CartItemCard.module.scss";
import { formatPrice } from "@/shared/lib/formatPrice";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useAddToCart } from "@/features/add-to-cart/model/useAddToCart";
import { useRemoveFromCart } from "@/features/remove-from-cart/model/useRemoveFromCart";
import AddToWishlistButton from "@/features/add-to-wishlist/ui/AddToWishlistButton";
import { useNavigate } from "react-router-dom";
import Loading from "@/shared/ui/loading/Loading";

export default function CartItemCard({ item }) {
  const [loading, setLoading] = useState(false);
  const addToCart = useAddToCart();
  const removeFromCart = useRemoveFromCart();

  const navigate = useNavigate();

  const add = async () => {
    if (loading) return;
    try {
      setLoading(true);
      await addToCart(item.id);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (loading) return;
    try {
      setLoading(true);
      await removeFromCart(item.id);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cls.card}>
      <div className={cls.image}>
        <img
          src={
            item?.images?.find((image) => image.isMain)?.url ||
            item?.images?.[0]?.url
          }
          alt=""
        />
      </div>

      <div className={cls.content}>
        <div className={cls.header}>
          <div className={cls.info}>
            <div
              className={cls.name}
              onClick={() =>
                navigate(`/products/${item.product.slug}/${item.sku}`)
              }
            >
              {item.product.name}
            </div>
            <div className={cls.color}>
              <div>Color:</div>
              <div className={cls.colorTitle}>
                {item?.colors?.length > 1
                  ? item.colors.map((color) => color.name).join(" / ")
                  : item?.colors?.[0]?.name}
              </div>
            </div>
            <div className={cls.viewDetails}>
              <span>View Details</span>
            </div>
          </div>
          <div className={cls.wishlistBtn}>
            <AddToWishlistButton variantId={item.id} size={24} />
          </div>
        </div>

        <div className={cls.bottom}>
          <div className={cls.price}>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </div>
          <div className={cls.quantity}>
            <button onClick={remove}>
              {item.quantity === 1 ? <Trash2 size={13} /> : <Minus size={16} />}
            </button>
            <span>{loading ? <Loading size="12px" /> : item.quantity}</span>
            <button onClick={add}>
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
