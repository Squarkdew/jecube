import React, { useEffect, useState } from "react";
import cls from "./ProductPage.module.scss";
import ProductView from "@/widgets/product-view/ui/ProductView";

export default function ProductPage() {
  return (
    <div className={cls.product}>
      <ProductView />
    </div>
  );
}
