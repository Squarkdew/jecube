import cls from "./Style.module.scss";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ProductTypesScreen({
  category,
  gender,
  handleClose,
  isMobile,
  open,
}) {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const types = [
    {
      id: "view-all",
      name: t("product-types.view-all"),
      slug: "",
    },
    ...category.types,
  ];

  const handleClick = (type) => {
    navigate(`/${gender}/${category.slug}/${type.slug}`);
    handleClose();
  };

  return (
    <AnimatedMenuList
      open={open}
      items={types}
      renderItem={(item) => (
        <button className={cls.itemButton} onClick={() => handleClick(item)}>
          <span>{item.name}</span>
          {isMobile ? <ChevronRight strokeWidth={1.5} /> : null}
        </button>
      )}
    />
  );
}
