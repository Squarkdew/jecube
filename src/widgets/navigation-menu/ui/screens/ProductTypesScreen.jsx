import { useEffect, useState } from "react";

import cls from "./Style.module.scss";
import AnimatedMenuList from "../AnimatedMenuList/AnimatedMenuList";
import { useNavigate } from "react-router-dom";

export default function ProductTypesScreen({ category, gender, onClose }) {
  const navigate = useNavigate();
  const types = [
    {
      id: "view-all",
      name: "View All",
      slug: "",
    },
    ...category.types,
  ];

  const handleClick = (type) => {
    navigate(`/${gender}/${category.slug}/${type.slug}`);
    onClose();
  };

  return (
    <AnimatedMenuList
      items={types}
      renderItem={(item) => (
        <button className={cls.itemButton} onClick={() => handleClick(item)}>
          <span>{item.name}</span>
        </button>
      )}
    />
  );
}
