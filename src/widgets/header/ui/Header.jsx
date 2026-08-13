import React, { useEffect, useState } from "react";
import cls from "./Header.module.scss";
import {
  Handbag,
  Heart,
  Search,
  TextAlignJustify,
  UserRound,
  X,
} from "lucide-react";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { useIsMobile } from "@/shared/hooks/useIsMobile";
import { useMenuNavigation } from "@/widgets/navigation-menu/model/useNavigation";

export default function Header({
  transparent = false,
  isMobileOpen,
  setIsMobileOpen,
}) {
  const [scrolled, setScrolled] = useState(false);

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
    }, 350);

    return () => clearTimeout(timer);
  }, [isMobileOpen]);

  const isScrolled = scrolled || !transparent || forceScrolled;

  const user = useAuthStore((state) => state.user);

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
          <span>Menu</span>
        </div>
        <div
          className={`${cls.searchIcon} ${
            isMobile && isMobileOpen ? cls.hide : ""
          }`}
        >
          <a>
            <Search size={18} strokeWidth={1.75} />
          </a>
          <span>Search</span>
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
          <a href="/favorites">
            <Heart />
          </a>
          <a href="/cart">
            <Handbag />
          </a>
          <a href="/login">
            {/* {user?.email} */}
            <UserRound />
          </a>
        </div>
      </div>
    </header>
  );
}
