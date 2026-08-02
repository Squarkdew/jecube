import { getProductBySlug } from "@/entities/product/model/product.api";
import ErrorPage from "@/pages/error-page/ui/ErrorPage";
import Loading from "@/shared/ui/loading/Loading";
import ProductView from "@/widgets/product-veiw/ui/ProductView";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductPage() {
  return (
    <div>
      <ProductView />
    </div>
  );
}
