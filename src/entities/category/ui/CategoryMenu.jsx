import React, { useEffect, useState } from "react";
import { getCategories } from "../model/category.api";
import cls from "./CategoryMenu.module.scss";

export default function CategoryMenu({ onSelect, open }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animated, setAnimated] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const res = await getCategories();

      setCategories(res);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        setAnimated(false);
      }, 200);

      return () => clearTimeout(timer);
    }

    setAnimated(true);
  }, [open]);

  if (error) {
    return <div>Error</div>;
  }

  return (
    <ul className={cls.list}>
      <li
        className={`${cls.item} ${animated ? cls.visible : ""}`}
        style={{
          transitionDelay: animated ? `350ms` : "0ms",
        }}
      >
        <span>Women</span>
      </li>
      <li
        className={`${cls.item} ${animated ? cls.visible : ""}`}
        style={{
          transitionDelay: animated ? `450ms` : "0ms",
        }}
      >
        <span>Men</span>
      </li>
      {categories.map((item, index) => (
        <li
          onClick={() => onSelect(item)}
          key={item.id}
          className={`${cls.item} ${animated ? cls.visible : ""}`}
          style={{
            transitionDelay: animated ? `${550 + index * 80}ms` : "0ms",
          }}
        >
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}
