import React, { useEffect, useState } from "react";
import cls from "./Header.module.scss";
import {
  Handbag,
  Heart,
  LogOut,
  Search,
  TextAlignJustify,
  UserRound,
  X,
} from "lucide-react";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { useIsMobile } from "@/shared/hooks/useIsMobile";
import { useMenuNavigation } from "@/widgets/navigation-menu/model/useNavigation";
import { logout } from "@/features/auth/api/logout";
import { useCartStore } from "@/entities/cart/model/useCartStore";
import { useSearchStore } from "@/features/search/model/useSearchStore";
import { useTranslation } from "react-i18next";

export default function Header({
  transparent = false,
  isMobileOpen,
  setIsMobileOpen,
}) {
  const [scrolled, setScrolled] = useState(false);

  const { t } = useTranslation();

  const isMobile = useIsMobile();
  const navigation = useMenuNavigation();

  const handleClose = () => {
    setTimeout(() => {
      navigation.reset();
    }, 300);
    setIsMobileOpen(!isMobileOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [forceScrolled, setForceScrolled] = useState(false);

  useEffect(() => {
    if (isMobileOpen) {
      setForceScrolled(true);
      return;
    }

    const timer = setTimeout(() => {
      setForceScrolled(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [isMobileOpen]);

  const isScrolled = scrolled || !transparent || forceScrolled;

  const user = useAuthStore((state) => state.user);
  const isAuth = useAuthStore((state) => state.isAuth);
  const isAuthChecking = useAuthStore((state) => state.isAuthChecking);

  const cart = useCartStore((state) => state.items);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const toggleSearch = useSearchStore((s) => s.toggle);

  const handleLogout = async () => {
    try {
      await logout();
      useAuthStore.getState().logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className={`${cls.header} ${isScrolled ? cls.scrolled : ""}`}>
      <div className={cls.left}>
        <div className={cls.burgerIcon} onClick={handleClose}>
          {isMobile && isMobileOpen ? (
            <a>
              <X size={22} strokeWidth={1.5} />
            </a>
          ) : (
            <a>
              <TextAlignJustify size={18} />
            </a>
          )}
          <span>{t("header.menu")}</span>
        </div>
        <div
          className={`${cls.searchIcon} ${
            isMobile && isMobileOpen ? cls.hide : ""
          }`}
          onClick={toggleSearch}
        >
          <a>
            <Search size={18} strokeWidth={1.75} />
          </a>
          <span>{t("header.search")}</span>
        </div>
      </div>
      <div className={cls.logo}>
        <a href="/">
          {/* <img src="/jecube-logo.png" alt="" /> */}
          JE CUBE
        </a>
      </div>
      <div className={cls.right}>
        <div className={cls.icons}>
          {!isAuthChecking && (
            <>
              {(!isMobile || isAuth) && (
                <a href="/wishlist">
                  <Heart />
                </a>
              )}
              <a href="/cart">
                <Handbag />
                {cart.length > 0 && (
                  <div className={cls.cartCounter}>
                    <span>{cartCount}</span>
                  </div>
                )}
              </a>
              {(!isMobile || !isAuth) &&
                (isAuth ? (
                  <div className={cls.user}>
                    <a style={{ cursor: "pointer" }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="8" r="5" />
                        <path d="M4 21a8 8 0 0 1 16 0H4Z" />
                      </svg>
                    </a>

                    <div className={cls.menu}>
                      <div className={cls.item}>
                        <UserRound />
                        <span>My Profile</span>
                      </div>

                      <div className={cls.item} onClick={handleLogout}>
                        <LogOut />
                        <span>Logout</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <a href="/login">
                    <UserRound />
                  </a>
                ))}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
