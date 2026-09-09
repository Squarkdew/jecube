import React from "react";
import { useCartStore } from "@/entities/cart/model/useCartStore";
import { formatPrice } from "@/shared/lib/formatPrice";

import cls from "./OrderSummary.module.scss";

export default function OrderSummary() {
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <aside className={cls.summary}>
      <div className={cls.header}>
        <h2>Order summary</h2>

        <span>
          {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
        </span>
      </div>

      {/* <div className={cls.items}>
        {items.map((item) => (
          <div className={cls.item} key={item.id}>
            <div className={cls.image}>
              <img src={item.images.url} alt={item.productName} />

              <span className={cls.quantity}>{item.quantity}</span>
            </div>

            <div className={cls.info}>
              <div className={cls.name}>{item.productName}</div>

              {item.color && <div className={cls.meta}>{item.color}</div>}

              {item.size && <div className={cls.meta}>Size: {item.size}</div>}
            </div>

            <div className={cls.price}>
              {formatPrice(Number(item.price) * item.quantity)}
            </div>
          </div>
        ))}
      </div> */}

      <div className={cls.divider} />

      <div className={cls.details}>
        <div className={cls.row}>
          <span>Subtotal</span>

          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className={cls.row}>
          <span>Delivery</span>

          <span className={cls.delivery}>Calculated later</span>
        </div>
      </div>

      <div className={cls.divider} />

      <div className={cls.total}>
        <span>Total</span>

        <strong>{formatPrice(subtotal)}</strong>
      </div>

      <p className={cls.note}>
        Delivery cost will be confirmed after your order is placed.
      </p>
    </aside>
  );
}
