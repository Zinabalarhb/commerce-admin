import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "@/store/language.store";

type Props = {
  children: React.ReactNode;
};

export default function LanguageProvider({ children }: Props) {
  const { i18n } = useTranslation();

  const { language } = useLanguageStore();

  useEffect(() => {
    i18n.changeLanguage(language);

    document.documentElement.lang = language;

    document.documentElement.dir =
      language === "ar" ? "rtl" : "ltr";
  }, [language, i18n]);

  return <>{children}</>;
}