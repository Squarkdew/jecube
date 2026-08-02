// app/layouts/ShopLayout.jsx

import { Outlet } from "react-router-dom";
import Header from "@/widgets/header/ui/Header";
import cls from "./ShopLayout.module.scss";
import { useState } from "react";
import NavigationMenu from "@/widgets/navigation-menu/ui/NavigationMenu/NavigationMenu";
import Footer from "@/widgets/footer/ui/Footer";
import ScrollToTop from "@/shared/lib/scrollToTop/ScrollToTop";

export default function ShopLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  return (
    <>
      <ScrollToTop />

      <Header isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />
      <NavigationMenu
        open={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <main className={cls.content}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
