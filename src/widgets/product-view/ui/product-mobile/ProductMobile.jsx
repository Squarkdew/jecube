import React, { useState } from "react";
import ProductGallery from "../product-gallery/ProductGallery";
import ProductBottomSheet from "../product-bottom-sheet/ProductBottomSheet";
import ProductInfo from "../product-info/ProductInfo";
import Footer from "@/widgets/footer/ui/Footer";
import cls from "./ProductMobile.module.scss";
import { useBottomSheet } from "../product-bottom-sheet/useBottomSheet";

const PEEK_HEIGHT = 120; // высота видимой части в свёрнутом виде — подберите под макет

export default function ProductMobile({
  product,
  selectedVariant,
  loading,
  setIsDetailsOpen,
}) {
  const { sheetRef, scrollRef, isOpen, handlers } = useBottomSheet({
    peekHeight: PEEK_HEIGHT,
  });
  return (
    <div className={cls.main}>
      <ProductGallery
        selectedVariant={selectedVariant}
        loading={loading}
        isOpen={isOpen}
      />
      <ProductBottomSheet
        sheetRef={sheetRef}
        scrollRef={scrollRef}
        isOpen={isOpen}
        handlers={handlers}
      >
        <ProductInfo
          loading={loading}
          product={product}
          isOpen={isOpen}
          selectedVariant={selectedVariant}
          setIsDetailsOpen={setIsDetailsOpen}
        />

        <Footer />
      </ProductBottomSheet>
    </div>
  );
}
