import { X, ArrowLeft } from "lucide-react";
import cls from "./MenuHeader.module.scss";
import { useTranslation } from "react-i18next";

export default function MenuHeader({ handleClose }) {
  const { t } = useTranslation();
  return (
    <div className={cls.header}>
      <button className={cls.button} onClick={handleClose}>
        <X strokeWidth={1.2} />

        <span>{t("menu.close")}</span>
      </button>
    </div>
  );
}
