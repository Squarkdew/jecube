import ScrollToTop from "@/shared/lib/scrollToTop/ScrollToTop";
import Footer from "@/widgets/footer/ui/Footer";
import Header from "@/widgets/header/ui/Header";
import NavigationMenu from "@/widgets/navigation-menu/ui/NavigationMenu/NavigationMenu";
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import cls from "./ShopLayout.module.scss";
import SearchPanel from "@/widgets/search-panel/ui/SearchPanel";

export default function ProductLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);
  return (
    <>
      <ScrollToTop />
      <Header isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />
      <SearchPanel />

      <NavigationMenu
        open={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
      <Outlet />
      <Footer />
    </>
  );
}
