import React, { forwardRef } from "react";
import cls from "./CategoriesSection.module.scss";
import { useNavigate } from "react-router-dom";
import ImageSkeleton from "@/shared/ui/image-skeleton/ImageSkeleton";
import { useTranslation } from "react-i18next";

const CategoriesSection = forwardRef(function CategoriesSection(_, ref) {
  const { t } = useTranslation();

  const categories = [
    {
      url: "https://res.cloudinary.com/dri8oq3st/image/upload/v1789489683/poster_women.jpg",
      title: t("categories-hero.women"),
      navigate: "/women/bags/",
    },
    {
      url: "https://res.cloudinary.com/dri8oq3st/image/upload/v1789489592/poster_men.jpg",
      title: t("categories-hero.men"),
      navigate: "/men/bags/",
    },
  ];
  const navigate = useNavigate();

  return (
    <div className={cls.main} ref={ref}>
      <div className={cls.text}>{t("categories-hero.shop")}</div>
      <div className={cls.categories}>
        {categories.map((el, i) => (
          <div
            className={cls.category}
            onClick={() => navigate(el.navigate)}
            key={i}
          >
            <div className={cls.img}>
              <ImageSkeleton
                className={cls.image}
                url={el.url}
                loading="eager"
                draggable={false}
                fetchPriority="high"
              />
            </div>
            <div className={cls.title}>{el.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default CategoriesSection;
