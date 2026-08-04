import cls from "./Style.module.scss";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import { ChevronRight } from "lucide-react";

export default function CategoriesScreen({
  open,
  onSelect,
  categories,
  isMobile,
}) {
  return (
    <AnimatedMenuList
      open={open}
      items={categories}
      renderItem={(item) => (
        <button className={cls.itemButton} onClick={() => onSelect(item)}>
          <span>{item.name}</span>
          {isMobile ? <ChevronRight strokeWidth={1.5} /> : null}
        </button>
      )}
    />
  );
}
