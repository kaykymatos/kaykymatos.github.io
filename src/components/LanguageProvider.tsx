"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { ui } from "@/data/content";
import { Locale, translations } from "@/data/translations";

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)[Locale];
  c: (typeof ui)[Locale];
} | null>(null);

// The saved language is an external store: the static HTML renders in
// Portuguese, then the client switches without a hydration mismatch.
const listeners = new Set<() => void>();
let current: Locale | null = null;

const readLocale = (): Locale => {
  if (current) return current;
  try {
    const saved = localStorage.getItem("locale");
    if (saved === "pt" || saved === "en" || saved === "es") return saved;
  } catch {}
  return "pt";
};

const setLocale = (locale: Locale) => {
  current = locale;
  try {
    localStorage.setItem("locale", locale);
  } catch {}
  listeners.forEach((notify) => notify());
};

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

export const LanguageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const locale = useSyncExternalStore<Locale>(subscribe, readLocale, () => "pt");

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale;
    document.title = translations[locale].pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translations[locale].metaDescription);
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: translations[locale], c: ui[locale] }}
    >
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
