import React from "react";
import cls from "./HeroSection.module.scss";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <div className={cls.hero}>
      <img src="/heroposter.avif" alt="" />

      <div className={cls.overlay}></div>

      <div className={cls.content}>
        <div className={cls.center}>
          <div className={cls.title}>women</div>

          <div className={cls.text}>High Summer Collection</div>

          <div
            className={cls.button}
            onClick={() => navigate("/women/bags/top-handles")}
          >
            Shop
          </div>
        </div>
      </div>
    </div>
  );
}
