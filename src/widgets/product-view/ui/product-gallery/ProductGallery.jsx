import React from "react";
import cls from "./ProductGallery.module.scss";
import ImageSkeleton from "@/shared/ui/image-skeleton/ImageSkeleton";
import Skeleton from "@/shared/ui/skeleton/Skeleton";
import AddToWishlistButton from "@/features/add-to-wishlist/ui/AddToWishlistButton";
import { useIsMobile } from "@/shared/hooks/useIsMobile";

export default function ProductGallery({ selectedVariant, loading, isOpen }) {
  const isMobile = useIsMobile();

  return (
    <div className={cls.gallery}>
      {loading ? (
        <div className={cls.image}>
          <Skeleton />
        </div>
      ) : (
        <div className={cls.imagesSection}>
          {isMobile ? (
            <div className={`${cls.wishlistButton} ${!isOpen ? cls.open : ""}`}>
              <AddToWishlistButton variantId={selectedVariant?.id} size={28} />
            </div>
          ) : null}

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
