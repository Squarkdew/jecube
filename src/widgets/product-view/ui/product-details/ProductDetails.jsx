import React, { useState, useRef, useLayoutEffect } from "react";
import cls from "./ProductDetails.module.scss";
import { ChevronDown, X } from "lucide-react";

export default function ProductDetails({
  product,
  selectedVariant,
  open,
  setIsDetailsOpen,
}) {
  const [isMaterialOpen, setIsMaterialOpen] = useState(false);

  const dropContentRef = useRef(null);
  const [dropHeight, setDropHeight] = useState(0);

  const dimensions = product?.dimensions ?? {};
  const features = product?.features ?? [];

  useLayoutEffect(() => {
    if (dropContentRef.current) {
      setDropHeight(dropContentRef.current.scrollHeight);
    }
  }, [isMaterialOpen, selectedVariant?.material?.name]);

  return (
    <>
      <div
        className={`${cls.overlay} ${open ? cls.overlayActive : ""}`}
        onClick={() => setIsDetailsOpen(false)}
      />

      <div
        className={`${cls.productDetails} ${
          open ? cls.productDetailsOpen : ""
        }`}
      >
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

                <span className={isMaterialOpen ? cls.chevronOpen : ""}>
                  <ChevronDown />
                </span>
              </button>

              <div
                className={`${cls.dropSection} ${
                  isMaterialOpen ? cls.dropOpen : ""
                }`}
                style={{
                  height: isMaterialOpen ? dropHeight : 0,
                }}
              >
                <div ref={dropContentRef} className={cls.dropSectionInner}>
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
