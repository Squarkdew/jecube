import cls from "./Style.module.scss";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";

export default function CategoriesScreen({ open, onSelect, categories }) {
  return (
    <AnimatedMenuList
      open={open}
      items={categories}
      renderItem={(item) => (
        <button className={cls.itemButton} onClick={() => onSelect(item)}>
          <span>{item.name}</span>
        </button>
      )}
    />
  );
}
