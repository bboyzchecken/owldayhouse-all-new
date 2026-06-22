"use client";

import Link from "next/link";
import { useLocale } from "@/context/locale-context";
import { PageHero } from "@/components/PageHero";
import { CheckIcon } from "@/components/CheckIcon";

export default function AboutPage() {
  const { t } = useLocale();
  const proofProject = t.work.projects.find((project) => project.id === "thammasat-reg");

  return (
    <main>
      <PageHero eyebrow={t.about.heading} heading={t.about.mission} />

      <section className="bg-surface-subtle py-14 lg:py-20">
        <div className="mx-auto max-w-(--container-brand) px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {t.about.differentiators.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-card border border-line bg-surface p-6 shadow-card-sm"
              >
                <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-success" />
                <p className="text-base font-semibold text-ink">{item}</p>
              </div>
            ))}
          </div>

          {proofProject && (
            <Link
              href="/work"
              className="mt-10 flex flex-col gap-2 rounded-card border border-line bg-surface p-6 shadow-card-sm transition-transform duration-250 hover:-translate-y-1 hover:shadow-card-lg sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-muted">{t.about.proofPoint}</p>
                <p className="mt-1 text-lg font-semibold text-ink">{proofProject.name}</p>
              </div>
              <span className="text-sm font-semibold text-primary">{t.home.workSection.viewAll}</span>
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
