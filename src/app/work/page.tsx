"use client";

import { useLocale } from "@/context/locale-context";
import { PageHero } from "@/components/PageHero";

export default function WorkPage() {
  const { t, locale } = useLocale();
  const activeLabel = locale === "th" ? "ใช้งานอยู่" : "Active";
  const discontinuedLabel = locale === "th" ? "ปิดให้บริการแล้ว" : "Discontinued";

  return (
    <main>
      <PageHero eyebrow={t.nav[2].label} heading={t.work.heading} />

      <section className="bg-surface-subtle py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {t.work.projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-card-sm transition-transform duration-250 hover:-translate-y-1 hover:shadow-card-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-muted">{project.category}</p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      project.status === "active"
                        ? "bg-success-soft text-success"
                        : "bg-surface-subtle text-muted"
                    }`}
                  >
                    {project.status === "active" ? activeLabel : discontinuedLabel}
                  </span>
                </div>
                <p className="text-lg font-semibold text-ink">{project.name}</p>
                <p className="text-sm text-muted">{project.client}</p>
                <p className="text-sm text-body">{project.description}</p>
                {"url" in project && project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-sm font-semibold text-primary"
                  >
                    {t.home.workSection.viewSite}
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-muted">{t.work.note}</p>
        </div>
      </section>
    </main>
  );
}
