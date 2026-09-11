import React from "react";
import { useNavigate } from "react-router-dom";

import cls from "./CheckoutAuthModal.module.scss";

export default function CheckoutAuthModal({ onClose }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    onClose();

    navigate(`/login?redirect=${encodeURIComponent("/checkout")}`);
  };

  const handleRegister = () => {
    onClose();

    navigate(`/register?redirect=${encodeURIComponent("/checkout")}`);
  };

  return (
    <div className={cls.overlay} onClick={onClose}>
      <div className={cls.modal} onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className={cls.close}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className={cls.content}>
          <h2>Continue to checkout</h2>

          <p>Please log in or create an account to continue with your order.</p>

          <div className={cls.actions}>
            <button type="button" className={cls.primary} onClick={handleLogin}>
              Log in
            </button>

            <button
              type="button"
              className={cls.secondary}
              onClick={handleRegister}
            >
              Create account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
