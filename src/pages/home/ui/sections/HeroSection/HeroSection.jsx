import React from "react";
import cls from "./HeroSection.module.scss";
import { useNavigate } from "react-router-dom";
import { cdn } from "@/shared/lib/image/cdn";

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <div className={cls.hero}>
      <img
        src={cdn(
          "https://res.cloudinary.com/dri8oq3st/image/upload/v1789491603/poster_hero2.jpg",
          1920
        )}
        alt=""
        fetchPriority="high"
      />

      <div className={cls.overlay}></div>

      <div className={cls.content}>
        <div className={cls.center}>
          <div className={cls.title}>women</div>

          <div className={cls.text}>JE CUBE TOTE BISHKEK</div>

          <div
            className={cls.button}
            onClick={() => navigate("/women/bags/tote")}
          >
            Discover
          </div>
        </div>
      </div>
    </div>
  );
}
