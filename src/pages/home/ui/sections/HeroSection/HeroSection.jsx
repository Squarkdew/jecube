import React from "react";
import cls from "./HeroSection.module.scss";

export default function HeroSection() {
  return (
    <div className={cls.hero}>
      <img
        src="https://us.louisvuitton.com/content/dam/lv/online/picture/us/homepage/2026/PUSH1_W_HIGH_SUMMER_US_V4_DI3.jpeg?wid=2400"
        alt=""
      />

      <div className={cls.overlay}></div>

      <div className={cls.content}>
        <div className={cls.title}>women</div>

        <div className={cls.text}>High Summer Collection</div>

        <div className={cls.button}>Shop</div>
      </div>
    </div>
  );
}
