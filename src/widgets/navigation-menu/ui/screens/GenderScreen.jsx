import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import cls from "./Style.module.scss";

export default function GenderScreen({ category, onSelect }) {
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
    <div className={cls.wrapper}>
      <AnimatedMenuList
        items={genders}
        renderItem={(item) => (
          <button
            className={cls.itemButton}
            onClick={() => onSelect(item.value)}
          >
            <span>{item.name}</span>
          </button>
        )}
      />
    </div>
  );
}
