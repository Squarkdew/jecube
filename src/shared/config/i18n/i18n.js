import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import ru from "./locales/ru.json";

// Чтобы добавить язык: locales/<код>.json + строка здесь + resources ниже
export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, ru: { translation: ru } },
    supportedLngs: LANGUAGES.map((l) => l.code),
    fallbackLng: "en",
    load: "languageOnly", // en-US -> en
    interpolation: { escapeValue: false },
    detection: { order: ["localStorage", "navigator"], caches: ["localStorage"] },
  });

// <html lang="..."> всегда соответствует выбранному языку
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

export default i18n;
