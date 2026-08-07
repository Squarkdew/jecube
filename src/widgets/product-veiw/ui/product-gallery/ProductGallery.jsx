import React from "react";
import cls from "./ProductGallery.module.scss";
import ImageSkeleton from "@/shared/ui/image-skeleton/ImageSkeleton";

export default function ProductGallery({ selectedVariant }) {
  return (
    <div className={cls.gallery}>
      {selectedVariant?.images.map((image) => (
        <div className={cls.image} key={image.id}>
          <ImageSkeleton url={image.url} />
        </div>
      ))}
    </div>
  );
}
