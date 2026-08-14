import EmptyState from "@/shared/ui/empty-state/EmptyState";
import React from "react";

export default function WishlistEmpty({ onReset }) {
  return (
    <EmptyState
      title="Your wishlist is empty."
      description="Save your favorite pieces here and find them whenever you're ready."
      buttonText="Discover now"
      onButtonClick={onReset}
    />
  );
}
