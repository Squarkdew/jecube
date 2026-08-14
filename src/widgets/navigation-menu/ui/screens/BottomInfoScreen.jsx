import cls from "./Style.module.scss";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Heart, Phone, UserRound } from "lucide-react";

export default function BottomInfoScreen({
  handleClose,
  isMobile,
  open,
  startIndex,
}) {
  const navigate = useNavigate();
  const items = [
    {
      id: "wishlist",
      name: "Wishlist",
      slug: "wishlist",
      icon: <Heart strokeWidth={1.3} />,
    },
    {
      id: "account",
      name: "Login or create an account",
      slug: "login",
      icon: <UserRound strokeWidth={1.3} />,
    },
    {
      id: "contacts",
      name: "Contact us",
      slug: "contacts",
      icon: <Phone strokeWidth={1.3} />,
    },
  ];

  const handleClick = (item) => {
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
