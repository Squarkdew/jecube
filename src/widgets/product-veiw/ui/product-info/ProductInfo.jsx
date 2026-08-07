import React from "react";
import cls from "./ProductInfo.module.scss";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "@/shared/lib/formatPrice";
import { Heart } from "lucide-react";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";

export default function ProductInfo({ product, selectedVariant }) {
  const navigate = useNavigate();

  return (
    <div className={cls.main}>
      <div className={cls.info}>
        <div className={cls.general}>
          <div>
            <h1>{product?.name}</h1>
            <div>{formatPrice(selectedVariant?.price)}</div>
          </div>
          <div className={cls.likeBtn}>
            <FavoriteBorderRoundedIcon />
          </div>
        </div>
        <div className={cls.interactions}>
          <div className={cls.switcher}>
            <div className={cls.selectedColor}>
              <div>COLOR:</div>
              <span>{selectedVariant?.color.name}</span>
            </div>
            <div className={cls.colors}>
              {product?.variants.map((el) => (
                <div className={cls.circleSection} key={el.id}>
                  <div
                    className={cls.rounded}
                    style={{
                      border:
                        el.sku === selectedVariant?.sku ? "1px solid #000" : "",
                    }}
                    onClick={() =>
                      navigate(`/products/${product.slug}/${el.sku}`)
                    }
                  >
                    <div
                      className={cls.circle}
                      style={{
                        backgroundColor: el.color.hex,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={cls.addButton}>
            <button>Add to bag</button>
          </div>
          <div className={cls.details}>
            <div className={cls.text}>{product?.description}</div>
            <div className={cls.openInfoBtn}>
              <span>Product details</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
