import { Award, BadgeCheck, Languages, Mail, Trophy } from "lucide-react";
import {
  certifications,
  competitionsAndConferences,
  languages,
  references,
} from "@/content/credentials";
import { Reveal } from "@/components/ui/reveal";

/**
 * Competitions, conferences, certifications, languages and references —
 * the verifiable record behind the projects. Content is code
 * (src/content/credentials.ts, sourced from the CV) so it stays accurate
 * even though the rest of the site is edited from the admin panel.
 */
export function Credentials() {
  return (
    <section id="credentials" aria-label="Competitions, certifications and references" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-3xl sm:mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Track record
          </p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            Competitions, conferences &amp; credentials.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty sm:text-xl">
            Presented at an IEEE conference, placed in a programming final, and certified across
            two universities in two countries.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-surface p-7 sm:p-9">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                <Trophy className="size-4 text-accent" strokeWidth={1.75} />
                Competitions &amp; conferences
              </h3>
              <ul className="mt-7 divide-y divide-line">
                {competitionsAndConferences.map((item) => (
                  <li key={item.title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                    <span className="w-28 shrink-0">
                      <span className="inline-block rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                        {item.result}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug text-pretty">
                        {item.title} <span className="font-normal text-subtle">· {item.year}</span>
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-muted text-pretty">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.05}>
              <div className="rounded-3xl border border-line bg-surface p-7 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                  <BadgeCheck className="size-4 text-accent" strokeWidth={1.75} />
                  Certifications
                </h3>
                <ul className="mt-6 space-y-5">
                  {certifications.map((cert) => (
                    <li key={cert.title} className="flex gap-3.5">
                      <Award className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
                      <div>
                        <p className="font-semibold leading-snug text-pretty">{cert.title}</p>
                        <p className="mt-0.5 text-sm text-muted">
                          {cert.issuer} · {cert.year}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line bg-surface p-7 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                  <Languages className="size-4 text-accent" strokeWidth={1.75} />
                  Languages
                </h3>
                <ul className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {languages.map((language) => (
                    <li key={language.name} className="rounded-2xl bg-surface-2 px-2 py-4">
                      <p className="font-semibold">{language.name}</p>
                      <p className="mt-0.5 text-[13px] text-muted">{language.level}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-4">
          <div className="rounded-3xl border border-line bg-surface p-7 sm:p-9">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">References</h3>
            <ul className="mt-7 grid gap-6 sm:grid-cols-3">
              {references.map((reference) => (
                <li key={reference.name}>
                  <p className="font-display text-xl font-semibold tracking-tight">{reference.name}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">
                    {reference.role}
                    <br />
                    {reference.organization}
                  </p>
                  <a
                    href={`mailto:${reference.email}`}
                    className="mt-2.5 inline-flex items-center gap-1.5 break-all text-sm font-medium text-accent hover:underline"
                  >
                    <Mail className="size-3.5 shrink-0" />
                    {reference.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
