import React from "react";
import cls from "./ProductGallery.module.scss";
import ImageSkeleton from "@/shared/ui/image-skeleton/ImageSkeleton";
import Skeleton from "@/shared/ui/skeleton/Skeleton";
import AddToWishlistButton from "@/features/add-to-wishlist/ui/AddToWishlistButton";

export default function ProductGallery({ selectedVariant, loading, isOpen }) {
  return (
    <div className={cls.gallery}>
      {loading ? (
        <div className={cls.image}>
          <Skeleton />
        </div>
      ) : (
        <div className={cls.imagesSection}>
          <div className={`${cls.wishlistButton} ${!isOpen ? cls.open : ""}`}>
            <AddToWishlistButton variantId={selectedVariant?.id} size={28} />
          </div>
          <div className={cls.images}>
            {selectedVariant?.images.map((image) => (
              <div className={cls.image} key={image.id}>
                <ImageSkeleton url={image.url} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
