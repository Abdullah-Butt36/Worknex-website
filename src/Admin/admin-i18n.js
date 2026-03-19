import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import translation files
import enTranslation from "../locales/en.json";
import esTranslation from "../locales/es.json";

// Create a separate instance for Admin
const adminI18n = i18n.createInstance();

adminI18n
  .use(LanguageDetector)
  .init({
    resources: {
      en: {
        translation: enTranslation,
      },
      es: {
        translation: esTranslation,
      },
    },
    fallbackLng: "es",
    interpolation: {
      escapeValue: false,
    },
    // Isolated detection configurations so it doesn't conflict with main app
    detection: {
      order: ["localStorage", "cookie", "queryString", "navigator"],
      lookupLocalStorage: "adminI18nextLng",
      lookupCookie: "adminI18nextLng",
      caches: ["localStorage", "cookie"],
    },
  });

export default adminI18n;
