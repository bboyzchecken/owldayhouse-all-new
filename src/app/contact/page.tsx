"use client";

import { useLocale } from "@/context/locale-context";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";

export default function ContactPage() {
  const { t, locale } = useLocale();
  const phoneLabel = locale === "th" ? "โทรศัพท์" : "Phone";
  const lineLabel = "LINE";
  const addressLabel = locale === "th" ? "ที่อยู่" : "Address";
  const hoursLabel = locale === "th" ? "เวลาทำการ" : "Hours";
  const mapLabel = locale === "th" ? "เปิดใน Google Maps →" : "Open in Google Maps →";

  return (
    <main>
      <PageHero eyebrow={t.nav[5].label} heading={t.contact.heading} />

      <section className="bg-surface-subtle py-14 lg:py-20">
        <div className="mx-auto grid max-w-(--container-brand) gap-10 px-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="rounded-card border border-line bg-surface p-6 shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{phoneLabel}</p>
              <a href={`tel:${t.contact.phone}`} className="mt-1 block text-lg font-semibold text-ink">
                {t.contact.phone}
              </a>
            </div>
            <div className="rounded-card border border-line bg-surface p-6 shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{lineLabel}</p>
              <a
                href={t.contact.line.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-lg font-semibold text-ink"
              >
                {t.contact.line.id}
              </a>
            </div>
            <div className="rounded-card border border-line bg-surface p-6 shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{addressLabel}</p>
              <p className="mt-1 text-base text-body">{t.contact.address}</p>
              <a
                href={t.contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-primary"
              >
                {mapLabel}
              </a>
            </div>
            <div className="rounded-card border border-line bg-surface p-6 shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{hoursLabel}</p>
              <p className="mt-1 text-base text-body">{t.contact.hours}</p>
            </div>

            <Button href={t.contact.messenger} variant="primary" className="w-fit">
              {t.chat.submitLabel}
            </Button>
          </div>

          <iframe
            title={addressLabel}
            src={`https://www.google.com/maps?q=${encodeURIComponent(t.contact.address)}&output=embed`}
            className="h-full min-h-[320px] w-full rounded-card border border-line"
            loading="lazy"
          />
        </div>
      </section>
    </main>
  );
}
