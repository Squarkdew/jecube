import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/features/auth/model/useAuthStore";

export default function ProtectedRoute() {
  const isAuth = useAuthStore((state) => state.isAuth);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);

  const location = useLocation();

  // Пока проверяем авторизацию — ничего не перенаправляем
  if (isAuthChecking) {
    return null;
  }

  // Не авторизован
  if (!isAuth) {
    const redirect = encodeURIComponent(location.pathname + location.search);

    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  return <Outlet />;
}
