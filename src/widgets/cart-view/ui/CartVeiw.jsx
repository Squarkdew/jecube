import { useCartStore } from "@/entities/cart/model/useCartStore";
import { useInitCart } from "@/entities/cart/model/useInitCart";
import CartItemCard from "@/entities/cart/ui/CartItemCard";
import React from "react";
import cls from "./CartVeiw.module.scss";
import { formatPrice } from "@/shared/lib/formatPrice";
import CartEmpty from "@/widgets/cart-empty/ui/CartEmpty";
import { useNavigate } from "react-router-dom";
import Skeleton from "@/shared/ui/skeleton/Skeleton";

export default function CartVeiw() {
  const cart = useCartStore((state) => state.items);
  const isLoading = useCartStore((state) => state.isLoading);
  const isInitialized = useCartStore((state) => state.isInitialized);

  const navigate = useNavigate();

  useInitCart();

  if (cart.length === 0 && isInitialized) {
    return (
      <div className={cls.empty}>
        <CartEmpty onReset={() => navigate(`/`)} />
      </div>
    );
  }

  const subtotal = cart?.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className={cls.cart}>
      <div className={cls.left}>
        <div className={cls.quantity}>{`Shopping Cart (${cartCount})`}</div>
        <div
          className={cls.items}
          style={{ backgroundColor: isLoading ? "#fff" : "rgb(233 233 233)" }}
        >
          {isLoading
            ? [1, 2, 3, 4].map((el) => (
                <div key={el} className={cls.cardSkeleton}>
                  <div className={cls.skeletonImage}>
                    <div className={cls.skeleton}>
                      <Skeleton />
                    </div>
                  </div>

                  <div className={cls.skeletonInfo}>
                    <div className={cls.skeleton}>
                      <Skeleton />
                    </div>
                    <div className={cls.skeleton}>
                      <Skeleton />
                    </div>
                    <div className={cls.skeleton}>
                      <Skeleton />
                    </div>
                  </div>
                </div>
              ))
            : cart.map((el) => <CartItemCard item={el} key={el.id} />)}
        </div>
      </div>
      <div className={cls.right}>
        <div className={cls.checkout}>
          <div className={cls.subtotal}>
            <div>Subtotal</div>
            <div>{formatPrice(subtotal)}</div>
          </div>
          <div className={cls.checkoutBtn}>
            <button
              className={cls.button}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
          <div className={cls.disclaimer}>
            By proceeding with this payment, you accept the Terms and Conditions
            of Sale and confirm that you have read and understood the Privacy
            Policy
          </div>
        </div>
      </div>
    </div>
  );
}
