// src/i18n.ts
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// ✅ Import translation JSON files
import translationEN from "./locales/en/translation.json";
import translationHI from "./locales/hi/translation.json";
import translationMR from "./locales/mr/translation.json";

// ✅ Define resources (all supported languages)
export const resources = {
  en: {
    translation: translationEN,
  },
  hi: {
    translation: translationHI,
  },
  mr: {
    translation: translationMR,
  },
} as const;

// ✅ Initialize i18n
i18n
  .use(LanguageDetector) // auto-detect user language
  .use(initReactI18next) // pass i18n to react-i18next
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en", // fallback if translation is missing
    debug: false, // set true only for debugging

    interpolation: {
      escapeValue: false, // react already handles XSS
    },
    detection: {
      // Options for LanguageDetector
      order: ["localStorage", "navigator"], // detect from localStorage first
      caches: ["localStorage"], // save user language in localStorage
    },
  });

export default i18n;
