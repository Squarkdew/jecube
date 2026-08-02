import Loading from "@/shared/ui/loading/Loading";
import cls from "./ProductGrid.module.scss";
import { ProductCard } from "@/entities/product";
import ProductEmpty from "@/widgets/product-empty/ui/ProductEmpty";

export function ProductGrid({ products, productLoading, onResent }) {
  if (productLoading)
    return (
      <div className={cls.loader}>
        <Loading size="32px" />
      </div>
    );

  if (!products || products.length === 0) {
    return <ProductEmpty onReset={onResent} />;
  }

  return (
    <section className={cls.grid}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
