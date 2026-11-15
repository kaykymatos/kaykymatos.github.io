"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Locale, translations } from "@/data/translations";

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)[Locale];
} | null>(null);

export const LanguageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [locale, setLocale] = useState<Locale>("pt");

  useEffect(() => {
    document.documentElement.lang =
      locale === "pt" ? "pt-BR" : locale === "en" ? "en" : "es";
    document.title = translations[locale].pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        translations[locale].metaDescription,
      );
    }
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
