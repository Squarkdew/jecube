import React from "react";
import cls from "./Footer.module.scss";
import { Globe } from "lucide-react";
export default function Footer() {
  return (
    <div className={cls.footer}>
      <div className={cls.footerNavigation}></div>
      <div className={cls.footerCompanyInfo}>
        <div className={cls.company}>© JE CUBE 2026</div>
        <div className={cls.logo}>
          <span></span>
        </div>
        <div className={cls.country}>
          <div>
            <Globe size={14} /> <span>INTERNATIONAL SITE/ENGLISH</span>
          </div>
        </div>
      </div>
    </div>
  );
}
