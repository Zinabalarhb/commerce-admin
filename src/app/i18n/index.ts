import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import arCommon from "./locales/ar/common.json";
import enCommon from "./locales/en/common.json";

import arNavigation from "./locales/ar/navigation.json";
import enNavigation from "./locales/en/navigation.json";

const savedLanguage = localStorage.getItem("language") || "ar";

export const languages = {
  ar: {
    translation: {
      ...arCommon,
      navigation: arNavigation,
    },
  },
  en: {
    translation: {
      ...enCommon,
      navigation: enNavigation,
    },
  },
};

i18n.use(initReactI18next).init({
  resources: languages,

  lng: savedLanguage,

  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;