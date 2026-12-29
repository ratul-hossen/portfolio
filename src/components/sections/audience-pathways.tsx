import Link from "next/link";
import { ArrowRight, Briefcase, FlaskConical, GraduationCap } from "lucide-react";
import { audiencePathways } from "@/content/credentials";
import { Reveal } from "@/components/ui/reveal";

const icons = {
  employers: Briefcase,
  research: FlaskConical,
  "higher-studies": GraduationCap,
} as const;

/**
 * Three entry points, one per audience: employers, research supervisors
 * and higher-studies reviewers. Each card leads with the proof that
 * audience cares about and links to the relevant part of the site.
 * Content lives in src/content/credentials.ts (sourced from the CV).
 */
export function AudiencePathways() {
  return (
    <section id="pathways" aria-label="Start here" className="px-5 pb-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Start here
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Whatever brought you here, start with the proof.
          </h2>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {audiencePathways.map((pathway, index) => {
            const Icon = icons[pathway.id];
            return (
              <Reveal key={pathway.id} delay={index * 0.06}>
                <article className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-7 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_24px_50px_-24px_rgb(0_0_0/0.35)] sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent">
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
                      {pathway.eyebrow}
                    </p>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-balance">
                    {pathway.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted text-pretty">{pathway.pitch}</p>
                  <ul className="mt-6 space-y-3 text-[15px] leading-relaxed">
                    {pathway.proof.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="text-pretty">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={pathway.cta.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-semibold text-accent"
                  >
                    {pathway.cta.label}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
