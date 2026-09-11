import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import cls from "./ProductSearchCard.module.scss";

export default function ProductSearchCard({ product, onClick, index = 0 }) {
  return (
    <Link
      to={`/products/${product.slug}/${product.sku}`}
      className={cls.card}
      onClick={onClick}
      style={{ transitionDelay: `${Math.min(index, 10) * 40}ms` }}
    >
      <div className={cls.imageWrap}>
        {product.image ? (
          <img src={product.image} alt={product.productName} loading="lazy" />
        ) : (
          <div className={cls.placeholder} />
        )}
      </div>

      <div className={cls.info}>
        <span className={cls.name}>{product.name}</span>
        <span className={cls.price}>{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}

function formatPrice(value) {
  return `$${Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
  })}`;
}
