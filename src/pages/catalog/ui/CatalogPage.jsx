import { getProducts } from "@/entities/product";

import { ProductGrid } from "@/widgets/product-grid/ui/ProductGrid";
import React, { useEffect, useState } from "react";
import cls from "./CatalogPage.module.scss";
import ErrorPage from "@/pages/error-page/ui/ErrorPage";
import Loading from "@/shared/ui/loading/Loading";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getCategory } from "@/entities/category/api/category.api";
import CatalogTypesNav from "./sections/CatalogTypesNav/CatalogTypesNav";
import ProductEmpty from "@/widgets/product-empty/ui/ProductEmpty";
import NProgress from "nprogress";
import Skeleton from "@/shared/ui/skeleton/Skeleton";

export function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [categoryInfo, setCategoryInfo] = useState([]);

  const [error, setError] = useState(null);
  const [productLoading, setProductLoading] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(false);

  const { gender, category, type } = useParams();

  const navigate = useNavigate();

  const get = async () => {
    setProductLoading(true);

    try {
      const categoryRes = await getCategory(category);
      const res = await getProducts({ gender, category, type });

      setCategoryInfo(categoryRes);
      setProducts(res);
    } catch (err) {
      setError(err);
    } finally {
      setProductLoading(false);
    }
  };

  useEffect(() => {
    get();
  }, [gender, category, type]);

  useEffect(() => {
    const loadCategory = async () => {
      setCategoryLoading(true);
      NProgress.start();

      try {
        const data = await getCategory(category);
        setCategoryInfo(data);
      } catch (err) {
        setError(err);
      } finally {
        setCategoryLoading(false);
        NProgress.done();
      }
    };

    loadCategory();
  }, [category]);

  if (error) return <ErrorPage status={error.status} />;

  return (
    <div className={cls.main}>
      <div className={cls.title}>
        {categoryLoading ? (
          <div className={cls.titleSkeleton}>
            <Skeleton />
          </div>
        ) : (
          <h1>{categoryInfo?.name}</h1>
        )}
      </div>
      <CatalogTypesNav
        categoryInfo={categoryInfo}
        categoryLoading={categoryLoading}
      />

      <div className={cls.grid}>
        <ProductGrid
          products={products}
          productLoading={productLoading}
          onResent={() => navigate(`/${gender}/${category}`)}
        />
      </div>
    </div>
  );
}
