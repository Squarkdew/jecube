import React from "react";
import cls from "./HeroSection.module.scss";

export default function HeroSection() {
  return (
    <div className={cls.hero}>
      <img
        src="https://www.miumiu.com/content/dam/miumiu/2026/000_homepage/07/CO_FW26_03_08/hero/hero_DT.jpg/jcr:content/renditions/cq5dam.web.3360.3360.webp"
        alt=""
      />

      <div className={cls.overlay}></div>

      <div className={cls.content}>
        <div className={cls.center}>
          <div className={cls.title}>women</div>

          <div className={cls.text}>High Summer Collection</div>

          <div className={cls.button}>Shop</div>
        </div>
      </div>
    </div>
  );
}
