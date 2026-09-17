import cls from "./ProductGrid.module.scss";
import { ProductCard } from "@/entities/product";
import ProductEmpty from "@/widgets/product-empty/ui/ProductEmpty";
import Skeleton from "@/shared/ui/skeleton/Skeleton";

export function ProductGrid({ products, productLoading, onResent }) {
  if (!products || (products.length === 0 && !productLoading)) {
    return <ProductEmpty onReset={onResent} />;
  }

  return (
    <section className={cls.grid}>
      {productLoading
        ? [1, 2, 3, 4].map((el) => (
            <div key={el} className={cls.cardSkeleton}>
              <div className={cls.imgSkeleton}>
                <Skeleton />
              </div>

              <div className={cls.titleSkeleton}>
                <Skeleton />
              </div>
            </div>
          ))
        : products.flatMap((product) =>
            (product.variants || [])
              .filter((variant) => variant.status === "active")
              .map((variant) => (
                <ProductCard
                  key={variant.id}
                  product={product}
                  variant={variant}
                />
              ))
          )}
    </section>
  );
}
