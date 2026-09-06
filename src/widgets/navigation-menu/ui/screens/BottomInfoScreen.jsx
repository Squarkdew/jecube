import cls from "./Style.module.scss";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Heart, LogOut, Phone, UserRound } from "lucide-react";
import { useAuthStore } from "@/features/auth/model/useAuthStore";
import { logout } from "@/features/auth/api/logout";

export default function BottomInfoScreen({
  handleClose,
  isMobile,
  open,
  startIndex,
}) {
  const navigate = useNavigate();
  const isAuth = useAuthStore((state) => state.isAuth);

  const items = [
    ...(isAuth
      ? [
          {
            id: "profile",
            name: "My Profile",
            slug: "profile",
            icon: <UserRound strokeWidth={1.3} />,
          },
        ]
      : []),
    {
      id: "wishlist",
      name: "Wishlist",
      slug: "wishlist",
      icon: <Heart strokeWidth={1.3} />,
    },
    ...(!isAuth
      ? [
          {
            id: "account",
            name: "Login or create an account",
            slug: "login",
            icon: <UserRound strokeWidth={1.3} />,
          },
        ]
      : []),

    {
      id: "contacts",
      name: "Contact us",
      slug: "contacts",
      icon: <Phone strokeWidth={1.3} />,
    },
    ...(isAuth
      ? [
          {
            id: "logout",
            name: "Logout",
            slug: "logout",
            icon: <LogOut strokeWidth={1.3} />,
          },
        ]
      : []),
  ];

  const handleClick = async (item) => {
    if (item.id === "logout") {
      try {
        await logout();
        useAuthStore.getState().logout();
        handleClose();
      } catch (e) {
        console.error("Logout failed:", error);
      }

      return;
    }
    navigate(`/${item.slug}`);
    handleClose();
  };

  return (
    <AnimatedMenuList
      startIndex={startIndex}
      open={open}
      items={items}
      renderItem={(item) => (
        <button className={cls.itemButton} onClick={() => handleClick(item)}>
          <span style={{ fontSize: "13px" }}>
            <span>{item.icon}</span>
            {item.name}
          </span>

          {isMobile ? <ChevronRight strokeWidth={1.5} /> : null}
        </button>
      )}
    />
  );
}
