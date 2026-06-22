"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";

export function Header() {
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-nav border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-(--container-brand) items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="font-display text-lg font-bold text-ink">
          {t.brand.nameEn}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {t.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-body hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <LanguageToggle />
          <Button href={t.contact.messenger} variant="primary">
            {t.chat.submitLabel}
          </Button>
        </div>

        <details className="md:hidden">
          <summary className="cursor-pointer list-none text-sm font-semibold text-primary">
            เมนู
          </summary>
          <nav className="absolute left-0 right-0 top-full flex flex-col gap-4 border-b border-line bg-surface px-6 py-6">
            {t.nav.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-body">
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <LanguageToggle />
            </div>
            <Button href={t.contact.messenger} variant="primary">
              {t.chat.submitLabel}
            </Button>
          </nav>
        </details>
      </div>
    </header>
  );
}
