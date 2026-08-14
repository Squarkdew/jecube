import { useEffect, useState } from "react";

import cls from "./AnimatedMenuList.module.scss";

export default function AnimatedMenuList({
  items = [],
  renderItem,
  open = true,
  startIndex = 0,
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!open) {
      setVisible(false);
      return;
    }
    setVisible(false);

    const timer = setTimeout(() => {
      setVisible(true);
    }, 150);

    return () => clearTimeout(timer);
  }, [open]);

  return (
    <ul className={cls.list}>
      {items.map((item, index) => (
        <li
          key={item.id}
          className={`
              ${cls.item}
              ${visible ? cls.visible : ""}
            `}
          style={{
            transitionDelay: visible ? `${(startIndex + index) * 80}ms` : "0ms",
          }}
        >
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}
