import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LEGAL_SLUGS, getLegalPath } from "@/shared/config/legal";
import cls from "./Footer.module.scss";
import { LanguageSwitcher } from "@/features/language-switcher";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className={cls.footer}>
      <div className={cls.inner}>
        <span className={cls.copy}>© JE CUBE {new Date().getFullYear()}</span>

        {/* <nav className={cls.legal} aria-label="Legal">
          <ul>
            {LEGAL_SLUGS.map((slug) => (
              <li key={slug}>
                <Link className={cls.link} to={getLegalPath(slug)}>
                  {t(`legal.${slug}.short`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav> */}

        <div className={cls.region}>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
