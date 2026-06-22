import { Eyebrow } from "./Eyebrow";

export function PageHero({
  eyebrow,
  heading,
  intro,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
}) {
  return (
    <section className="bg-surface py-14 lg:py-20">
      <div className="mx-auto max-w-(--container-brand) px-6 text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-ink lg:text-5xl">
          {heading}
        </h1>
        {intro && <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </section>
  );
}
