import ProductView from "@/widgets/product-veiw/ui/ProductView";
import React, { useEffect, useState } from "react";
import cls from "./ProductPage.module.scss";

export default function ProductPage() {
  return (
    <div className={cls.product}>
      <ProductView />
    </div>
  );
}
