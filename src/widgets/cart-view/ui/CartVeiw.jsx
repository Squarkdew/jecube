import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCartStore } from "@/entities/cart/model/useCartStore";
import { useInitCart } from "@/entities/cart/model/useInitCart";
import { useAuthStore } from "@/features/auth/model/useAuthStore";

import CartItemCard from "@/entities/cart/ui/CartItemCard";
import CartEmpty from "@/widgets/cart-empty/ui/CartEmpty";

import CheckoutAuthModal from "@/features/auth/ui/CheckoutAuthModal";

import Skeleton from "@/shared/ui/skeleton/Skeleton";
import { formatPrice } from "@/shared/lib/formatPrice";

import cls from "./CartVeiw.module.scss";

export default function CartVeiw() {
  const cart = useCartStore((state) => state.items);
  const isLoading = useCartStore((state) => state.isLoading);
  const isInitialized = useCartStore((state) => state.isInitialized);

  const isAuth = useAuthStore((state) => state.isAuth);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const navigate = useNavigate();

  useInitCart();

  const handleCheckout = () => {
    if (isAuth) {
      navigate("/checkout");
      return;
    }

    setIsAuthModalOpen(true);
  };

  if (cart.length === 0 && isInitialized) {
    return (
      <div className={cls.empty}>
        <CartEmpty onReset={() => navigate("/")} />
      </div>
    );
  }

  const subtotal = cart?.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <div className={cls.cart}>
        <div className={cls.left}>
          <div className={cls.quantity}>Shopping Cart ({cartCount})</div>

          <div
            className={cls.items}
            style={{
              backgroundColor: isLoading ? "#fff" : "rgb(233 233 233)",
            }}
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
                onClick={handleCheckout}
                type="button"
              >
                Proceed to Checkout
              </button>
            </div>

            <div className={cls.disclaimer}>
              By proceeding with this payment, you accept the Terms and
              Conditions of Sale and confirm that you have read and understood
              the Privacy Policy
            </div>
          </div>
        </div>
      </div>

      {isAuthModalOpen && (
        <CheckoutAuthModal onClose={() => setIsAuthModalOpen(false)} />
      )}
    </>
  );
}
