"use client";

import { useLocale } from "@/context/locale-context";
import { PageHero } from "@/components/PageHero";
import { CheckIcon } from "@/components/CheckIcon";
import { Button } from "@/components/Button";

export default function ServicesPage() {
  const { t } = useLocale();

  return (
    <main>
      <PageHero eyebrow={t.nav[1].label} heading={t.services.heading} intro={t.services.intro} />

      <section className="bg-surface-subtle py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {t.services.items.map((item, index) => (
              <div
                key={item.name}
                className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-card-sm transition-transform duration-250 hover:-translate-y-1 hover:shadow-card-lg"
              >
                <span className="font-mono text-3xl font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-lg font-semibold text-ink">{item.name}</p>
                <p className="text-sm text-muted">{item.description}</p>
                <ul className="mt-auto flex flex-col gap-1.5 border-t border-line pt-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-body">
                      <CheckIcon className="mt-0.5 h-4 w-4 flex-none text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button href={t.services.cta.href} variant="primary">
              {t.services.cta.label}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
