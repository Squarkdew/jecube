import React from "react";
import ProductGallery from "../product-gallery/ProductGallery";
import ProductInfo from "../product-info/ProductInfo";
import cls from "./ProductDesktop.module.scss";
import Footer from "@/widgets/footer/ui/Footer";

export default function ProductDesktop({ product, selectedVariant }) {
  return (
    <div className={cls.main}>
      <div className={cls.desktop}>
        <ProductGallery selectedVariant={selectedVariant} />

        <ProductInfo product={product} selectedVariant={selectedVariant} />
      </div>

      <Footer />
    </div>
  );
}
