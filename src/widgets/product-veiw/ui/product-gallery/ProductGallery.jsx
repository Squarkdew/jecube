import React from "react";
import cls from "./ProductGallery.module.scss";

export default function ProductGallery({ selectedVariant }) {
  return (
    <div className={cls.gallery}>
      {selectedVariant?.images.map((image) => (
        <div className={cls.image} key={image.id}>
          <img src={image.url} />
        </div>
      ))}
    </div>
  );
}
