import ImageCarousel from "@/shared/ui/image-carousel/ImageCarousel";
import React from "react";
import { useNavigate } from "react-router-dom";
import cls from "./WishlistCard.module.scss";
import { formatPrice } from "@/shared/lib/formatPrice";
import { Handbag } from "lucide-react";
import AddToWishlistButton from "@/features/add-to-wishlist/ui/AddToWishlistButton";

export default function WishlistCard({ variant }) {
  console.log(variant);
  const navigate = useNavigate();

  return (
    <div
      className={cls.card}
      onClick={() =>
        navigate(`/products/${variant.product.slug}/${variant.sku}`)
      }
    >
      <div className={cls.wishlistButton}>
        <AddToWishlistButton variantId={variant.id} />
      </div>
      <div className={cls.imageWrap}>
        <ImageCarousel
          images={variant?.images || []}
          altFallback={variant?.product?.name}
          showArrowsOnHover
          resetKey={variant?.id}
        />
      </div>

      <div className={cls.body}>
        <div className={cls.info}>
          <h3 className={cls.title}>{variant?.product?.name}</h3>
          <span className={cls.price}>{formatPrice(variant.price)}</span>
        </div>
        <div
          className={cls.addToBag}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <Handbag size={17} />
          <span>Add to bag</span>
        </div>
      </div>
    </div>
  );
}
