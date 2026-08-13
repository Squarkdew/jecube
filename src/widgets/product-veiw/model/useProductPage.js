import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductBySlug } from "@/entities/product/model/product.api";
import NProgress from "nprogress";

export function useProductPage() {
  const { productSlug, variantSku } = useParams();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        NProgress.start();

        const res = await getProductBySlug(productSlug);

        setProduct(res);

        if (!variantSku && res.variants.length) {
          navigate(`/products/${res.slug}/${res.variants[0].sku}`, {
            replace: true,
          });
        }
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
        NProgress.done();
      }
    }

    fetchProduct();
  }, [productSlug]);

  const selectedVariant = product?.variants.find(
    (variant) => variant.sku === variantSku
  );

  useEffect(() => {
    if (!product || !variantSku) return;

    if (!selectedVariant) {
      setError({ status: 404 });
    }
  }, [variantSku, product, selectedVariant]);

  return {
    product,
    selectedVariant,
    loading,
    error,
  };
}
