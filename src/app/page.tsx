"use client";

import Link from "next/link";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { useLocale } from "@/context/locale-context";

export default function Home() {
  const { t } = useLocale();
  const { home, work } = t;
  const featuredWork = home.featuredWork
    .map((id) => work.projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <>
      <main>
        {/* Hero */}
        <section className="bg-surface py-14 lg:py-24">
          <div className="mx-auto max-w-(--container-brand) px-6 text-center">
            <Eyebrow>{home.hero.eyebrow}</Eyebrow>
            <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-ink lg:text-5xl">
              {home.hero.heading}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">{home.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {home.hero.ctas.map((cta) => (
                <Button key={cta.href} href={cta.href} variant={cta.href === "/talon" ? "primary" : "secondary"}>
                  {cta.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="bg-surface-subtle py-14 lg:py-24">
          <div className="mx-auto max-w-(--container-brand) px-6">
            <div className="grid gap-6 md:grid-cols-3">
              {home.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-card border border-line bg-surface p-6 shadow-card-sm"
                >
                  <p className="text-base font-semibold text-ink">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ladder / service steps */}
        <section className="bg-surface py-14 lg:py-24">
          <div className="mx-auto max-w-(--container-brand) px-6">
            <Eyebrow>{home.ladderSection.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold text-ink lg:text-4xl">
              {home.ladderSection.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted">{home.ladderSection.intro}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {home.ladder.map((step) => (
                <Link
                  key={step.step}
                  href={step.href}
                  className="group flex flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-card-sm transition-transform duration-250 hover:-translate-y-1 hover:shadow-card-lg"
                >
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-sm font-bold text-primary">
                      {String(step.step).padStart(2, "0")}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-ink">{step.name}</p>
                  <p className="text-sm text-muted">{step.description}</p>

                  <div>
                    {step.priceLabel && (
                      <p className="text-xs font-medium uppercase tracking-wide text-muted">
                        {step.priceLabel}
                      </p>
                    )}
                    <p className="text-xl font-bold text-primary">{step.price}</p>
                  </div>

                  <ul className="mt-auto flex flex-col gap-1.5 border-t border-line pt-3">
                    {step.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-body">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="mt-0.5 h-4 w-4 flex-none text-success"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured work */}
        <section className="bg-surface-subtle py-14 lg:py-24">
          <div className="mx-auto max-w-(--container-brand) px-6">
            <Eyebrow>{home.workSection.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold text-ink lg:text-4xl">
              {home.workSection.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted">{home.workSection.intro}</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredWork.map((project) => (
                <div
                  key={project.id}
                  className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-card-sm transition-transform duration-250 hover:-translate-y-1 hover:shadow-card-lg"
                >
                  <p className="text-sm font-medium text-muted">{project.category}</p>
                  <p className="text-lg font-semibold text-ink">{project.name}</p>
                  <p className="text-sm text-muted">{project.description}</p>
                  {"url" in project && project.url && (
                    <a href={project.url} className="text-sm font-semibold text-primary" target="_blank" rel="noopener noreferrer">
                      {home.workSection.viewSite}
                    </a>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button href="/work" variant="secondary">
                {home.workSection.viewAll}
              </Button>
            </div>
          </div>
        </section>

        {/* CTA band */}
        <section className="bg-dark py-14 lg:py-24">
          <div className="mx-auto max-w-(--container-brand) px-6 text-center">
            <Eyebrow onDark>{home.ctaBand.eyebrow}</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold text-white lg:text-4xl">
              {home.ctaBand.headingPrefix} <em className="font-extrabold italic">{home.ctaBand.headingEmphasis}</em>
            </h2>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-on-dark-muted">
              {home.ctaBand.subheading}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/talon" variant="on-dark">
                {home.hero.ctas[0].label}
              </Button>
              <Button href={t.contact.messenger} variant="outline-white">
                {t.chat.submitLabel}
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
