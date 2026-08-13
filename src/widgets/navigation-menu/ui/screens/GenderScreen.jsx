import { ChevronRight } from "lucide-react";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import cls from "./Style.module.scss";

export default function GenderScreen({ category, onSelect, isMobile, open }) {
  const genders = [
    {
      id: "women",
      name: "Women",
      value: "women",
    },
    {
      id: "men",
      name: "Men",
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
