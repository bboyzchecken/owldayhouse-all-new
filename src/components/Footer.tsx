"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";

export function Footer() {
  const { t, locale } = useLocale();
  const gregorianYear = new Date().getFullYear();
  const year = locale === "th" ? gregorianYear + 543 : gregorianYear;
  const menuLabel = locale === "th" ? "เมนู" : "Menu";
  const contactLabel = locale === "th" ? "ติดต่อเรา" : "Contact Us";
  const phoneLabel = locale === "th" ? "โทร" : "Phone";
  const registeredLabel = locale === "th" ? "บริษัทจดทะเบียน" : "Registered Company";

  return (
    <footer className="bg-dark text-on-dark">
      <div className="mx-auto grid max-w-(--container-brand) gap-12 px-6 py-16 md:grid-cols-4">
        <div className="space-y-3">
          <p className="font-display text-lg font-bold text-white">{t.brand.nameEn}</p>
          <p className="text-sm text-on-dark-muted">{t.brand.tagline}</p>
          <div className="flex gap-4 pt-2 text-sm">
            <a href={t.contact.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a href={t.contact.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={t.contact.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-white">{menuLabel}</p>
          {t.nav.map((link) => (
            <Link key={link.href} href={link.href} className="block text-sm text-on-dark-muted">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-white">{contactLabel}</p>
          <p className="text-sm text-on-dark-muted">{t.contact.address}</p>
          <p className="text-sm text-on-dark-muted">
            {phoneLabel} {t.contact.phone}
          </p>
          <p className="text-sm text-on-dark-muted">LINE {t.contact.line.id}</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-white">{registeredLabel}</p>
          <p className="text-sm text-on-dark-muted">{t.brand.legalName}</p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-on-dark-muted">
        © {year} {t.brand.legalName}
      </div>
    </footer>
  );
}
