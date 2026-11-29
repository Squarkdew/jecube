import React from "react";
import cls from "./HeroSection.module.scss";
import { useNavigate } from "react-router-dom";
import { cdn } from "@/shared/lib/image/cdn";
import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className={cls.hero}>
      <img
        src={cdn(
          "https://res.cloudinary.com/dri8oq3st/image/upload/v1789492078/poster_hero.jpg",
          3000
        )}
        alt=""
        fetchPriority="high"
      />

      <div className={cls.overlay}></div>

      <div className={cls.content}>
        <div className={cls.center}>
          <div className={cls.title}>{t("hero.women")}</div>

          <div className={cls.text}>JE CUBE TOTE BISHKEK</div>

          <div
            className={cls.button}
            onClick={() => navigate("/women/bags/tote")}
          >
            {t("hero.discover")}
          </div>
        </div>
      </div>
    </div>
  );
}
