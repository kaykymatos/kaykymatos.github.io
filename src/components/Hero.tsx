"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { links } from "@/data/content";
import { useLanguage } from "./LanguageProvider";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export const Hero = () => {
  const { t, c } = useLanguage();

  return (
    <section
      id="sobre"
      className="shell flex min-h-svh flex-col justify-between gap-8 pb-8 pt-24"
    >
      <p className="label arrive" style={delay(100)}>
        {t.hero.specialization}
      </p>

      {/* Capped by height too, so the actions stay on the first screen. */}
      <h1 className="display text-[clamp(4.5rem,min(19vw,26svh),16rem)]">
        <span className="line-mask">
          <span>Kayky</span>
        </span>{" "}
        <span className="line-mask">
          <span style={delay(90)}>
            Matos<span className="text-signal">.</span>
          </span>
        </span>
      </h1>

      <div>
        <div className="draw mb-8 h-px bg-ink/30" style={delay(250)} />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <p
            className="arrive max-w-xl text-balance text-3xl font-medium leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:col-span-6"
            style={delay(300)}
          >
            {c.statement}
          </p>

          <div className="arrive lg:col-span-4" style={delay(400)}>
            <p className="max-w-prose leading-relaxed text-muted">
              {t.hero.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projetos"
                className="press inline-flex min-h-12 items-center gap-2 bg-ink px-5 font-medium text-paper hover:bg-signal hover:text-on-signal"
              >
                {t.hero.projects}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a
                href="#contato"
                className="press inline-flex min-h-12 items-center border border-line px-5 font-medium hover:border-ink"
              >
                {t.hero.contact}
              </a>
            </div>
          </div>

          <dl
            className="arrive flex gap-10 lg:col-span-2 lg:flex-col lg:gap-6"
            style={delay(500)}
          >
            <div>
              <dt className="label">{c.now}</dt>
              <dd className="mt-1 text-sm">{c.nowRole}</dd>
            </div>
            <div>
              <dt className="label">Links</dt>
              <dd className="mt-1 flex flex-col text-sm">
                {[
                  ["GitHub", links.github],
                  ["LinkedIn", links.linkedin],
                ].map(([name, href]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press group inline-flex min-h-11 items-center gap-1 hover:text-signal"
                  >
                    {name}
                    <ArrowUpRight size={14} className="nudge" aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
