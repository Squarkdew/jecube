import EmptyState from "@/shared/ui/empty-state/EmptyState";
import React from "react";

export default function CartEmpty({ onReset }) {
  return (
    <EmptyState
      title="Your cart is empty."
      description="Add something you love to your cart and come back whenever you're ready to check out."
      buttonText="Continue shopping"
      onButtonClick={onReset}
    />
  );
}
