"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { PageHero } from "@/components/PageHero";
import { CheckIcon } from "@/components/CheckIcon";
import { Button } from "@/components/Button";

export default function TalonPage() {
  const { t, locale } = useLocale();
  const billingLabel = locale === "th" ? "การจ่ายเงิน" : "Billing";
  const turnaroundLabel = locale === "th" ? "ระยะเวลา" : "Turnaround";
  const priceLabel = locale === "th" ? "ราคา" : "Price";
  const careHeading = locale === "th" ? "ดูแลต่อหลังเว็บเสร็จ" : "Care plans after launch";
  const viewAllPackages = locale === "th" ? "ดูแพ็กเกจทั้งหมด →" : "View all packages →";

  return (
    <main>
      <PageHero eyebrow={t.talon.subheading} heading={t.talon.heading} intro={t.talon.description} />

      <section className="bg-surface-subtle py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-card border border-line bg-surface p-6 text-center shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{priceLabel}</p>
              <p className="mt-2 font-mono text-3xl font-bold text-primary">{t.talon.price}</p>
              <p className="mt-1 text-sm text-muted">{t.talon.billing}</p>
            </div>
            <div className="rounded-card border border-line bg-surface p-6 text-center shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{turnaroundLabel}</p>
              <p className="mt-2 text-2xl font-bold text-primary">{t.talon.turnaround}</p>
            </div>
            <div className="rounded-card border border-line bg-surface p-6 text-center shadow-card-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{billingLabel}</p>
              <p className="mt-2 text-sm text-body">{t.talon.billing}</p>
            </div>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {t.talon.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 rounded-card border border-line bg-surface p-4 shadow-card-sm"
              >
                <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-success" />
                <span className="text-base text-body">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <Button href={t.talon.cta.href} variant="primary">
              {t.talon.cta.label}
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <h2 className="text-2xl font-bold text-ink lg:text-3xl">{careHeading}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.packages.monthlyCare.map((plan) => (
              <div key={plan.name} className="rounded-card border border-line bg-surface-subtle p-6">
                <p className="text-lg font-semibold text-ink">{plan.name}</p>
                <p className="mt-1 text-xl font-bold text-primary">{plan.price}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/packages" className="text-sm font-semibold text-primary">
              {viewAllPackages}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
