import React, { useState } from "react";
import cls from "./ProductDetails.module.scss";
import { ChevronDown, X } from "lucide-react";

export default function ProductDetails({
  product,
  selectedVariant,
  open,
  setIsDetailsOpen,
}) {
  const [isMaterialOpen, setIsMaterialOpen] = useState(false);

  const dimensions = product?.dimensions ?? {};
  const features = product?.features ?? [];

  return (
    <>
      <div
        className={`${cls.overlay} ${open ? cls.active : ""}`}
        onClick={() => setIsDetailsOpen(false)}
      />

      <div className={`${cls.productDetails} ${open ? cls.open : ""}`}>
        <div className={cls.header}>
          <h2>Product details</h2>

          <div className={cls.icon} onClick={() => setIsDetailsOpen(false)}>
            <X size={24} />
          </div>
        </div>

        <div className={cls.information}>
          <div className={cls.mainInfo}>
            <div className={cls.description}>{product?.description ?? ""}</div>

            <div className={cls.features}>
              <ul>
                {features.map((el) => (
                  <li key={el.id}>{el?.value ?? ""}</li>
                ))}
              </ul>
            </div>

            <div className={cls.dimensions}>
              <div>
                Height{" "}
                {dimensions.height != null
                  ? `${Number(dimensions.height)} cm`
                  : ""}
              </div>

              <div>
                Width{" "}
                {dimensions.width != null
                  ? `${Number(dimensions.width)} cm`
                  : ""}
              </div>

              <div>
                Length{" "}
                {dimensions.length != null
                  ? `${Number(dimensions.length)} cm`
                  : ""}
              </div>
            </div>

            <div className={cls.materialDrop}>
              <button
                type="button"
                onClick={() => setIsMaterialOpen((prev) => !prev)}
              >
                <p>Materials</p>

                <span className={isMaterialOpen ? cls.open : ""}>
                  <ChevronDown />
                </span>
              </button>

              <div
                className={`${cls.dropSection} ${
                  isMaterialOpen ? cls.dropSectionOpen : ""
                }`}
              >
                <div>
                  Main material:{" "}
                  <span>{selectedVariant?.material?.name ?? ""}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
