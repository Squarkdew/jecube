import React, { useEffect, useState } from "react";
import cls from "./CategoryMenu.module.scss";
import { getCategory } from "../model/category.api";
import { useNavigate } from "react-router-dom";

export default function CategoryTypesMenu({ category }) {
  const [types, setTypes] = useState([]);
  const [animated, setAnimated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTypes(category.types);

    setTimeout(() => {
      setAnimated(true);
    }, 50);
  }, [category]);

  console.log(types);

  return (
    <ul className={cls.list}>
      {types.map((item, index) => (
        <li
          key={item.id}
          onClick={() => navi}
          className={`${cls.item} ${animated ? cls.visible : ""}`}
          style={{
            transitionDelay: `${index * 80}ms`,
          }}
        >
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
