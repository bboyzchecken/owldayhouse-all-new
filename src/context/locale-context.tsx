"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import th from "../../content/site-content.json";
import en from "../../content/site-content.en.json";

export type Locale = "th" | "en";

const contentByLocale = { th, en };
export type SiteContent = typeof th;

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: SiteContent;
} | null>(null);

const STORAGE_KEY = "odh-locale";

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "th";
  const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
  return saved === "th" || saved === "en" ? saved : "th";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: contentByLocale[locale] as SiteContent }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
