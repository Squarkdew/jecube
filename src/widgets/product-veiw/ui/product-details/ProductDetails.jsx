import React from "react";
import cls from "./ProductDetails.module.scss";
import { X } from "lucide-react";

export default function ProductDetails({
  product,
  selectedVariant,
  open,
  setIsDetailsOpen,
}) {
  return (
    <>
      <div
        className={`${cls.overlay} ${open ? cls.active : ""}`}
        onClick={() => setIsDetailsOpen(false)}
      />

      <div className={`${cls.productDetails} ${open ? cls.open : ""}`}>
        <div className={cls.header}>
          <div className={cls.icon} onClick={() => setIsDetailsOpen(false)}>
            <X size={24} />
          </div>
        </div>
        <div className={cls.information}>
          <div className={cls.mainInfo}>
            <h2>Product details</h2>

            <div className={cls.description}>{product?.description}</div>
            <div>Other information</div>
          </div>
        </div>
      </div>
    </>
  );
}
