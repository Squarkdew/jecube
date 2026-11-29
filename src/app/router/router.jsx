import { Route, Routes } from "react-router-dom";
import { CatalogPage } from "@/pages/catalog";
import Header from "@/widgets/header/ui/Header";
import Layout from "../layouts/MainLayout";
import MainLayout from "../layouts/MainLayout";
import HomePage from "@/pages/home/ui/HomePage";
import ShopLayout from "../layouts/ShopLayout";
import ErrorPage from "@/pages/error-page/ui/ErrorPage";
import RegisterPage from "@/pages/register/ui/RegisterPage";
import VerifyEmailPage from "@/pages/verify-email/ui/VerifyEmailPage";
import LoginPage from "@/pages/login/ui/LoginPage";
import ProductPage from "@/pages/product/ui/ProductPage";
import ProductLayout from "../layouts/ProductLayout";
import WishlistPage from "@/pages/wishlist/ui/WishlistPage";
import CartPage from "@/pages/cart/ui/CartPage";
import CheckoutPage from "@/pages/checkout/ui/CheckoutPage";
import ProtectedRoute from "@/shared/routes/ProtectedRoute";
import { LegalPage } from "@/pages/legal";

export function Router() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route element={<ProductLayout />}>
        <Route
          path="/products/:productSlug/:variantSku?"
          element={<ProductPage />}
        />
      </Route>

      <Route element={<ShopLayout />}>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/legal/:slug" element={<LegalPage />} />

        <Route path="/verify-email" element={<VerifyEmailPage />} />

        <Route path="/:gender/:category/:type?" element={<CatalogPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<CheckoutPage />} />
        </Route>

        <Route path="*" element={<ErrorPage status={404} />} />
      </Route>
    </Routes>
  );
}
