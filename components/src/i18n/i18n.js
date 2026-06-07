import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import uz from "./locales/uz";
import ru from "./locales/ru";
import en from "./locales/en";
import zh from "./locales/zh";
import { extra } from "./extra";

const savedLang = localStorage.getItem("lang") || "uz";

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: { ...uz, ...extra.uz } },
    ru: { translation: { ...ru, ...extra.ru } },
    en: { translation: { ...en, ...extra.en } },
    zh: { translation: { ...zh, ...extra.zh } },
  },
  lng: savedLang,
  fallbackLng: "uz",
  interpolation: { escapeValue: false },
});

export default i18n;
