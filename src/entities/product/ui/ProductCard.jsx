import { formatPrice } from "@/shared/lib/formatPrice";
import cls from "./ProductCard.module.scss";
import ImageCarousel from "@/shared/ui/image-carousel/ImageCarousel";
import ColorDot from "@/shared/ui/color-dot/ColorDot";
import { useNavigate } from "react-router-dom";

export function ProductCard({ product }) {
  const navigate = useNavigate();

  const { variant, colors = [] } = product;

  return (
    <article
      className={cls.card}
      onClick={() => navigate(`/products/${product.slug}/${variant.sku}`)}
    >
      <div className={cls.imageWrap}>
        <ImageCarousel
          images={variant?.images || []}
          altFallback={product.name}
          showArrowsOnHover
          resetKey={variant?.id}
        />
      </div>

      <div className={cls.body}>
        <div>
          <h3 className={cls.title}>{product.name}</h3>

          <span className={cls.price}>{formatPrice(variant.price)}</span>
        </div>

        {colors.length > 1 && (
          <div className={cls.colors}>
            {colors.map((color) => {
              const isActive = color.id === variant.colorId;

              return (
                <div
                  key={color.id}
                  className={`${cls.colorItem} ${isActive ? cls.active : ""}`}
                >
                  <ColorDot color={color.hex} />
                  <span className={cls.bar} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}
