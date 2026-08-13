import React, { useState } from "react";
import ProductGallery from "../product-gallery/ProductGallery";
import ProductBottomSheet from "../product-bottom-sheet/ProductBottomSheet";
import ProductInfo from "../product-info/ProductInfo";
import Footer from "@/widgets/footer/ui/Footer";
import cls from "./ProductMobile.module.scss";

export default function ProductMobile({ product, selectedVariant }) {
  return (
    <div className={cls.main}>
      <ProductGallery selectedVariant={selectedVariant} />
      <ProductBottomSheet>
        {({ isOpen }) => (
          <>
            <ProductInfo
              product={product}
              isOpen={isOpen}
              selectedVariant={selectedVariant}
            />

            <Footer />
          </>
        )}
      </ProductBottomSheet>
    </div>
  );
}
