import cls from "./ProductCard.module.scss";
import ImageCarousel from "@/shared/ui/image-carousel/ImageCarousel";
import ColorDot from "@/shared/ui/color-dot/ColorDot";
import { useNavigate } from "react-router-dom";

export function ProductCard({ product, variant }) {
  const navigate = useNavigate();

  const variants = product.variants || [];

  // Сначала текущий вариант,
  // затем остальные варианты
  const orderedVariants = [
    variant,
    ...variants.filter((v) => v.id !== variant.id),
  ];

  return (
    <article
      className={cls.card}
      onClick={() => navigate(`/products/${product.slug}/${variant.sku}`)}
    >
      <div className={cls.imageWrap}>
        <ImageCarousel
          images={variant.images || []}
          altFallback={product.name}
          showArrowsOnHover
          resetKey={variant.id}
        />
      </div>

      <div className={cls.body}>
        <h3 className={cls.title}>{product.name}</h3>

        <div className={cls.colors}>
          {orderedVariants.slice(0, 2).map((item) => (
            <ColorDot key={item.id} colors={item.colors || []} />
          ))}

          {orderedVariants.length > 2 && (
            <span className={cls.moreColors}>
              +{orderedVariants.length - 2}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
