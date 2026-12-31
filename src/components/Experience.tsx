"use client";

import { axis, roles } from "@/data/content";
import { CareerTree } from "./CareerTree";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const span = axis.end - axis.start;
const years = Array.from({ length: span }, (_, i) => axis.start + i);
const percent = (value: number) => `${(value / span) * 100}%`;

export const Experience = () => {
  const { t, c } = useLanguage();
  const entries = t.experience.entries;

  return (
    <section id="experiencia" className="shell py-24 sm:py-32">
      <SectionHeading index="01" title={t.experience.title} />

      {/* Trace waterfall: oldest first, so time flows down and to the right. */}
      <figure aria-label={c.timeline} className="mb-20 sm:mb-28">
        <div className="label mb-3 grid grid-cols-6 border-b border-line pb-2" aria-hidden="true">
          {years.map((year) => (
            <span key={year}>
              <span className="sm:hidden">’{String(year).slice(2)}</span>
              <span className="hidden sm:inline">{year}</span>
            </span>
          ))}
        </div>
        <ol>
          {roles
            .map((role, index) => ({ role, entry: entries[index], index }))
            .reverse()
            .map(({ role, entry, index }, row) => (
              <li key={role.id} className="border-b border-line">
                <a href={`#role-${role.id}`} className="group block py-3">
                  <div
                    style={{
                      marginLeft: percent(role.from - axis.start),
                      width: percent(role.to - role.from),
                    }}
                  >
                    <Reveal delay={row * 120}>
                      <div
                        className={`h-2.5 transition-colors duration-150 ${
                          index === 0
                            ? "bg-signal"
                            : "bg-ink/35 group-hover:bg-ink"
                        }`}
                      />
                    </Reveal>
                  </div>
                  <div
                    className="mt-2 flex flex-wrap items-baseline gap-x-3 text-sm"
                    style={{
                      // The newest span starts far right: align its label to the end.
                      justifyContent: index === 0 ? "flex-end" : "flex-start",
                      paddingLeft: index === 0 ? 0 : percent(role.from - axis.start),
                    }}
                  >
                    <span className="font-medium">{role.company}</span>
                    <span className="label">
                      {index === 0 ? `2025 → ${c.today}` : entry.period}
                    </span>
                  </div>
                </a>
              </li>
            ))}
        </ol>
      </figure>

      <ol>
        {entries.map((entry, index) => {
          const role = roles[index];
          return (
            <li
              key={role.id}
              id={`role-${role.id}`}
              className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-8 lg:py-14"
            >
              <div className="lg:col-span-4">
                <p className="label">{entry.period}</p>
                <p className="mt-2 text-lg font-medium">{role.company}</p>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-balance text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  {entry.role}
                </h3>
                {"progression" in entry && (
                  <CareerTree company={role.company} steps={entry.progression} />
                )}
                <p className="mt-4 max-w-[62ch] leading-relaxed text-muted">
                  {entry.description}
                </p>
                <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                  {entry.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="border-t border-line py-3 text-sm leading-relaxed"
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
                {role.stack.length > 0 && (
                  <p className="label mt-5">
                    <span className="sr-only">{c.stack}: </span>
                    {role.stack.join("  /  ")}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};
