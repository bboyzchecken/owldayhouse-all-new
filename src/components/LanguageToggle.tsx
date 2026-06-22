"use client";

import { useLocale } from "@/context/locale-context";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex h-10 items-center rounded-full border border-line p-1 text-xs font-semibold">
      <button
        type="button"
        onClick={() => setLocale("th")}
        aria-pressed={locale === "th"}
        className={`rounded-full px-2.5 py-1.5 transition-colors ${
          locale === "th" ? "bg-primary text-on-primary" : "text-muted hover:text-ink"
        }`}
      >
        TH
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`rounded-full px-2.5 py-1.5 transition-colors ${
          locale === "en" ? "bg-primary text-on-primary" : "text-muted hover:text-ink"
        }`}
      >
        EN
      </button>
    </div>
  );
}
