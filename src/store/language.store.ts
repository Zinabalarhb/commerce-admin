import { create } from "zustand";

export type Language = "ar" | "en";

type LanguageState = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const getInitialLanguage = (): Language => {
  const saved = localStorage.getItem("language");

  if (saved === "ar" || saved === "en") {
    return saved;
  }

  return "ar";
};

export const useLanguageStore = create<LanguageState>((set) => ({
  language: getInitialLanguage(),

  setLanguage: (language) => {
    localStorage.setItem("language", language);

    set({ language });
  },
}));