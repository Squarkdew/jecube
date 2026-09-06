import Loading from "@/shared/ui/loading/Loading";
import React, { useState } from "react";
import { useProductPage } from "../model/useProductPage";
import ErrorPage from "@/pages/error-page/ui/ErrorPage";
import cls from "./ProductView.module.scss";
import ProductDesktop from "./product-desktop/ProductDesktop";
import Footer from "@/widgets/footer/ui/Footer";
import { useIsMobile } from "@/shared/hooks/useIsMobile";
import ProductMobile from "./product-mobile/ProductMobile";
import ProductDetails from "./product-details/ProductDetails";

export default function ProductView() {
  const { product, selectedVariant, loading, error } = useProductPage();
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const isMobile = useIsMobile();

  if (error)
    return (
      <div className={cls.middle}>
        <ErrorPage status={error.status} />
      </div>
    );

  return (
    <div>
      <ProductDetails
        product={product}
        selectedVariant={selectedVariant}
        open={isDetailsOpen}
        setIsDetailsOpen={setIsDetailsOpen}
      />
      {isMobile ? (
        <ProductMobile
          product={product}
          selectedVariant={selectedVariant}
          loading={loading}
          setIsDetailsOpen={setIsDetailsOpen}
        />
      ) : (
        <ProductDesktop
          product={product}
          selectedVariant={selectedVariant}
          loading={loading}
          setIsDetailsOpen={setIsDetailsOpen}
        />
      )}
    </div>
  );
}
