import React from "react";
import cls from "./CategoriesSection.module.scss";
import { useNavigate } from "react-router-dom";

export default function CategoriesSection() {
  const categories = [
    { img: "./poster.avif", title: "Women's Bags", url: "/women/bags/" },
    {
      img: "./poster2.avif",
      title: "Eyewear for Her",
      url: "/women/accessories/eyewear/",
    },
    {
      img: "./poster3.avif",
      title: "Men's Crossbody Bags",
      url: "/men/bags/crossbody/",
    },
    {
      img: "./poster4.avif",
      title: "Women's Accessories",
      url: "/women/accessories",
    },
  ];

  const navigate = useNavigate();
  return (
    <div className={cls.main}>
      <div className={cls.text}>Shop by Category</div>
      <div className={cls.categories}>
        {categories.map((el, i) => (
          <div
            className={cls.category}
            onClick={() => navigate(el.url)}
            key={i}
          >
            <div className={cls.img}>
              <img src={el.img} alt="" />
            </div>
            <div className={cls.title}>{el.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
