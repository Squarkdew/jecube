import ScrollToTop from "@/shared/lib/scrollToTop/ScrollToTop";
import Footer from "@/widgets/footer/ui/Footer";
import Header from "@/widgets/header/ui/Header";
import NavigationMenu from "@/widgets/navigation-menu/ui/NavigationMenu/NavigationMenu";
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import cls from "./ShopLayout.module.scss";

export default function ProductLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  return (
    <>
      <ScrollToTop />
      <Header isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      <NavigationMenu
        open={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
      <Outlet />
    </>
  );
}
