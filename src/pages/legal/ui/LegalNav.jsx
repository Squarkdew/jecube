import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LEGAL_SLUGS, getLegalPath } from "@/shared/config/legal";
import s from "./LegalPage.module.scss";

export function LegalNav() {
  const { t } = useTranslation();

  return (
    <nav className={s.nav}>
      {LEGAL_SLUGS.map((slug) => (
        <NavLink
          key={slug}
          to={getLegalPath(slug)}
          className={({ isActive }) =>
            isActive ? `${s.link} ${s.active}` : s.link
          }
        >
          {t(`legal.${slug}.title`)}
        </NavLink>
      ))}
    </nav>
  );
}
