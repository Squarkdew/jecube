import WishlistCard from "@/entities/wishlist/ui/WishlistCard";
import Skeleton from "@/shared/ui/skeleton/Skeleton";
import React from "react";
import cls from "./WishlistGrid.module.scss";

export default function WishlistGrid({ wishlist, wishlistLoading }) {
  return (
    <section className={cls.grid}>
      {wishlistLoading
        ? [1, 2, 3, 4].map((el) => (
            <div key={el} className={cls.cardSkeleton}>
              <div className={cls.imgSkeleton}>
                <Skeleton />
              </div>
              <div className={cls.titleSkeleton}>
                <Skeleton />
              </div>
              <div className={cls.priceSkeleton}>
                <Skeleton />
              </div>
            </div>
          ))
        : wishlist.map((el) => <WishlistCard key={el.id} variant={el} />)}
    </section>
  );
}
