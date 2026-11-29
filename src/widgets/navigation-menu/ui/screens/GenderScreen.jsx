import { ChevronRight } from "lucide-react";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import cls from "./Style.module.scss";
import { useTranslation } from "react-i18next";

export default function GenderScreen({ category, onSelect, isMobile, open }) {
  const { t } = useTranslation();
  const genders = [
    {
      id: "women",
      name: t("gender.women"),
      value: "women",
    },
    {
      id: "men",
      name: t("gender.men"),
      value: "men",
    },
  ];

  return (
    <AnimatedMenuList
      open={open}
      items={genders}
      renderItem={(item) => (
        <button className={cls.itemButton} onClick={() => onSelect(item.value)}>
          <span>{item.name}</span>
          {isMobile ? <ChevronRight strokeWidth={1.5} /> : null}
        </button>
      )}
    />
  );
}
