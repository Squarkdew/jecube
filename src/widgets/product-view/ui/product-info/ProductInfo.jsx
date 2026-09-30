import React from "react";
import cls from "./ProductInfo.module.scss";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "@/shared/lib/formatPrice";
import { useIsMobile } from "@/shared/hooks/useIsMobile";
import Skeleton from "@/shared/ui/skeleton/Skeleton";
import AddToWishlistButton from "@/features/add-to-wishlist/ui/AddToWishlistButton";
import AddToCartButton from "@/features/add-to-cart/ui/AddToCartButton";
import { getColorBackground } from "@/shared/lib/color/getColorBackground";

export default function ProductInfo({
  loading,
  product,
  selectedVariant,
  isOpen,
  setIsDetailsOpen,
}) {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const remainingCount = Math.max((product?.variants?.length || 0) - 2, 0);

  const colorName = selectedVariant?.colors
    ?.map((color) => color.name)
    .filter(Boolean)
    .join(" / ");

  return (
    <div className={cls.main}>
      <div className={cls.info}>
        <div className={cls.general}>
          <div className={cls.mainInfo}>
            <div className={cls.title}>
              {loading ? <Skeleton /> : product?.name}
            </div>

            <div className={cls.price}>
              {loading ? <Skeleton /> : formatPrice(selectedVariant?.price)}
            </div>
          </div>

          {loading ? null : isMobile ? (
            <div
              className={`${cls.variantSwitcher} ${isOpen ? cls.isOpen : ""}`}
            >
              <div className={cls.colors}>
                {product?.variants?.slice(0, 2).map((el) => (
                  <div className={cls.circleSection} key={el.id}>
                    <div
                      className={cls.rounded}
                      style={{
                        border:
                          el.sku === selectedVariant?.sku
                            ? "1px solid #000"
                            : "",
                      }}
                      onClick={() =>
                        navigate(`/products/${product.slug}/${el.sku}`)
                      }
                    >
                      <div
                        className={cls.circle}
                        style={{
                          background: getColorBackground(el?.colors),
                        }}
                      />
                    </div>
                  </div>
                ))}

                {remainingCount > 0 && (
                  <div className={cls.moreVariants}>+{remainingCount}</div>
                )}
              </div>

              <div className={cls.likeBtn}>
                <AddToWishlistButton
                  variantId={selectedVariant?.id}
                  size={28}
                />
              </div>
            </div>
          ) : (
            <div className={cls.likeBtn}>
              <AddToWishlistButton variantId={selectedVariant?.id} size={28} />
            </div>
          )}
        </div>

        <div className={cls.interactions}>
          <div
            className={`${cls.switcher} ${
              !isOpen && isMobile ? cls.isOpen : ""
            }`}
          >
            {loading ? (
              <Skeleton />
            ) : (
              <>
                <div className={cls.selectedColor}>
                  <div>{`${
                    selectedVariant?.colors?.length > 1 ? "COLORS:" : "COLOR:"
                  }`}</div>
                  <span>
                    {selectedVariant?.colors?.length > 1
                      ? selectedVariant.colors
                          .map((color) => color.name)
                          .join(" / ")
                      : selectedVariant?.colors?.[0]?.name}
                  </span>
                </div>

                <div className={cls.colors}>
                  {product?.variants?.map((el) => (
                    <div className={cls.circleSection} key={el.id}>
                      <div
                        className={cls.rounded}
                        style={{
                          border:
                            el.sku === selectedVariant?.sku
                              ? "1px solid #000"
                              : "",
                        }}
                        onClick={() =>
                          navigate(`/products/${product.slug}/${el.sku}`)
                        }
                      >
                        <div
                          className={cls.circle}
                          style={{
                            background: getColorBackground(el?.colors),
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className={cls.addButton}>
            <AddToCartButton
              variantId={selectedVariant?.id}
              disabled={loading}
            />
          </div>

          <div className={cls.details}>
            {loading ? (
              <Skeleton />
            ) : (
              <>
                <div className={cls.text}>{product?.description}</div>

                <div
                  className={cls.openInfoBtn}
                  onClick={() => setIsDetailsOpen(true)}
                >
                  <span>Product details</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
