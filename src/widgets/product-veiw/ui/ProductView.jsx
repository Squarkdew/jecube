import Loading from "@/shared/ui/loading/Loading";
import React from "react";
import { useProductPage } from "../model/useProductPage";
import ErrorPage from "@/pages/error-page/ui/ErrorPage";
import cls from "./ProductView.module.scss";
import ProductDesktop from "./product-desktop/ProductDesktop";
import Footer from "@/widgets/footer/ui/Footer";
import { useIsMobile } from "@/shared/hooks/useIsMobile";
import ProductMobile from "./product-mobile/ProductMobile";

export default function ProductView() {
  const { product, selectedVariant, loading, error } = useProductPage();

  const isMobile = useIsMobile();

  if (loading)
    return (
      <div className={cls.middle}>
        <Loading size="40px" />
      </div>
    );

  if (error)
    return (
      <div className={cls.middle}>
        <ErrorPage status={error.status} />
      </div>
    );

  return isMobile ? (
    <ProductMobile product={product} selectedVariant={selectedVariant} />
  ) : (
    <ProductDesktop product={product} selectedVariant={selectedVariant} />
  );
}
