import React from "react";
import cls from "./ProductGallery.module.scss";
import ImageSkeleton from "@/shared/ui/image-skeleton/ImageSkeleton";
import Skeleton from "@/shared/ui/skeleton/Skeleton";

export default function ProductGallery({ selectedVariant, loading }) {
  return (
    <div className={cls.gallery}>
      {loading ? (
        <div className={cls.image}>
          <Skeleton />
        </div>
      ) : (
        selectedVariant?.images.map((image) => (
          <div className={cls.image} key={image.id}>
            <ImageSkeleton url={image.url} />
          </div>
        ))
      )}
    </div>
  );
}
