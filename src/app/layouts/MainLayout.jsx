import { Outlet } from "react-router-dom";
import Header from "@/widgets/header/ui/Header";
import { useState } from "react";
import NavigationMenu from "@/widgets/navigation-menu/ui/NavigationMenu/NavigationMenu";
import Footer from "@/widgets/footer/ui/Footer";
import ScrollToTop from "@/shared/lib/scrollToTop/ScrollToTop";

export default function MainLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  return (
    <>
      <ScrollToTop />
      <Header
        transparent
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <NavigationMenu
        open={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />

      <Outlet />
      <Footer />
    </>
  );
}
