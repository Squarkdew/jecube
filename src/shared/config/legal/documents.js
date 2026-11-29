import enPrivacy from "./content/en/privacy-policy.md?raw";
import enCookies from "./content/en/cookie-policy.md?raw";
import enTerms from "./content/en/terms-of-use.md?raw";
import enOffer from "./content/en/public-offer.md?raw";
import ruPrivacy from "./content/ru/privacy-policy.md?raw";
import ruCookies from "./content/ru/cookie-policy.md?raw";
import ruTerms from "./content/ru/terms-of-use.md?raw";
import ruOffer from "./content/ru/public-offer.md?raw";

export const LEGAL_SLUGS = ["privacy-policy", "cookie-policy", "terms-of-use", "public-offer"];

// Чтобы добавить язык: положите md в content/<код>/ и добавьте блок сюда
const CONTENT = {
  en: { "privacy-policy": enPrivacy, "cookie-policy": enCookies, "terms-of-use": enTerms, "public-offer": enOffer },
  ru: { "privacy-policy": ruPrivacy, "cookie-policy": ruCookies, "terms-of-use": ruTerms, "public-offer": ruOffer },
};

// Если для языка нет перевода документа — показываем английский
export const getLegalContent = (slug, lang) => (CONTENT[lang] ?? CONTENT.en)[slug];
export const getLegalPath = (slug) => `/legal/${slug}`;
