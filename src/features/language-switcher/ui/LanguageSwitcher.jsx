import { useEffect, useRef, useState } from "react";
import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "@/shared/config/i18n";
import cls from "./LanguageSwitcher.module.scss";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const current =
    LANGUAGES.find((l) => l.code === i18n.resolvedLanguage) ?? LANGUAGES[0];

  // закрытие по клику вне меню и по Escape
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const select = (code) => {
    i18n.changeLanguage(code); // сохраняется в localStorage автоматически
    setOpen(false);
  };

  return (
    <div className={cls.root} ref={rootRef}>
      <button
        type="button"
        className={cls.trigger}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Globe size={14} strokeWidth={1.5} aria-hidden="true" />
        <span>
          {t("footer.region")} / {current.label}
        </span>
      </button>

      {open && (
        <ul className={cls.menu} aria-label={t("footer.chooseLanguage")}>
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                className={`${cls.option} ${
                  l.code === current.code ? cls.active : ""
                }`}
                aria-current={l.code === current.code}
                onClick={() => select(l.code)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
