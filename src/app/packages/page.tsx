"use client";

import { useLocale } from "@/context/locale-context";
import { PageHero } from "@/components/PageHero";
import { CheckIcon } from "@/components/CheckIcon";
import { Button } from "@/components/Button";

export default function PackagesPage() {
  const { t, locale } = useLocale();
  const buildOnceHeading = locale === "th" ? "สร้างเว็บ / ระบบ" : "Build your site or system";
  const monthlyHeading = locale === "th" ? "แพ็กดูแลรายเดือน" : "Monthly care plans";
  const popularLabel = locale === "th" ? "ยอดนิยม" : "Popular";

  return (
    <main>
      <PageHero eyebrow={t.nav[3].label} heading={t.packages.heading} />

      <section className="bg-surface-subtle py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <h2 className="text-2xl font-bold text-ink lg:text-3xl">{buildOnceHeading}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.packages.buildOnce.map((pkg, index) => (
              <div
                key={pkg.name}
                className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-card-sm transition-transform duration-250 hover:-translate-y-1 hover:shadow-card-lg"
              >
                <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-sm font-bold text-primary w-fit">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-lg font-semibold text-ink">{pkg.name}</p>
                <p className="text-sm text-muted">{pkg.description}</p>
                <p className="text-xl font-bold text-primary">{pkg.price}</p>
                <ul className="mt-auto flex flex-col gap-1.5 border-t border-line pt-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-body">
                      <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <h2 className="text-2xl font-bold text-ink lg:text-3xl">{monthlyHeading}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.packages.monthlyCare.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col gap-3 rounded-card border bg-surface p-6 shadow-card-sm ${
                  "popular" in plan && plan.popular ? "border-primary ring-2 ring-accent-soft" : "border-line"
                }`}
              >
                {"popular" in plan && plan.popular && (
                  <span className="w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary">
                    {popularLabel}
                  </span>
                )}
                <p className="text-lg font-semibold text-ink">{plan.name}</p>
                <p className="text-xl font-bold text-primary">{plan.price}</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-body">
                      <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-muted">{t.packages.note}</p>
          <div className="mt-6 text-center">
            <Button href={t.contact.messenger} variant="primary">
              {t.packages.cta}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
