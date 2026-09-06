import React, { useEffect } from "react";
import cls from "./WishlistPage.module.scss";
import { useWishlistStore } from "@/entities/wishlist/model/useWishlistStore";
import WishlistGrid from "@/widgets/wishlist-grid/ui/WishlistGrid";
import WishlistEmpty from "@/widgets/wishlist-empty/ui/WishlistEmpty";
import { useNavigate } from "react-router-dom";
import { useInitWishlist } from "@/entities/wishlist/model/useInitWishlist";

export default function WishlistPage() {
  const wishlist = useWishlistStore((state) => state.items);
  const isLoading = useWishlistStore((state) => state.isLoading);
  const isInitialized = useWishlistStore((state) => state.isInitialized);

  useInitWishlist();

  const navigate = useNavigate();
  if (wishlist.length === 0 && isInitialized) {
    return (
      <div className={cls.empty}>
        <WishlistEmpty onReset={() => navigate(`/`)} />
      </div>
    );
  }
  return (
    <div className={cls.wishlist}>
      <div className={cls.quantity}>{`Wishlist (${wishlist.length})`}</div>

      <WishlistGrid wishlist={wishlist} wishlistLoading={isLoading} />
    </div>
  );
}
