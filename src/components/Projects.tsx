"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

export const Projects = () => {
  const { t, c } = useLanguage();

  return (
    <section id="projetos" className="shell py-24 sm:py-32">
      <SectionHeading index="02" title={t.projects.title} />

      <div className="space-y-28 sm:space-y-40">
        {projects.map((project, index) => {
          const entry = t.projects.entries[project.entry];
          const href = project.demo ?? project.github ?? undefined;
          const flow = c.flows[project.id];
          const imageAlt = `${project.title} — ${entry.imageAlt}`;

          return (
            <article key={project.id}>
              {/* Decorative duplicate of the text link below. */}
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="group block"
              >
                <Reveal>
                  <div
                    className={`relative aspect-[4/3] overflow-hidden border border-line sm:aspect-[16/9] ${
                      project.fit === "contain" ? "bg-[#9273bd]" : "bg-raised"
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={imageAlt}
                      fill
                      sizes="(max-width: 1408px) 100vw, 1280px"
                      className={`transition-transform duration-[250ms] ease-out [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover:scale-[1.015] ${
                        project.fit === "cover"
                          ? "object-cover object-left-top"
                          : "m-auto !h-auto !w-[min(80%,26rem)] object-contain"
                      }`}
                    />
                  </div>
                </Reveal>
              </a>

              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="label" aria-hidden="true">
                    0{index + 1} / 0{projects.length}
                  </p>
                  <h3 className="display mt-3 text-5xl sm:text-6xl">
                    {project.title}
                  </h3>
                </div>

                <div className="lg:col-span-7">
                  <p className="max-w-[62ch] text-lg leading-relaxed">
                    {entry.description}
                  </p>

                  <p className="label mt-8" id={`flow-${project.id}`}>
                    {c.flowLabel}
                  </p>
                  <ol
                    aria-labelledby={`flow-${project.id}`}
                    className="mt-3 flex flex-wrap items-center gap-y-2 font-mono text-sm"
                  >
                    {flow.map((step, i) => (
                      <li key={step} className="flex items-center">
                        <span className="border border-line px-3 py-1.5">
                          {step}
                        </span>
                        {i < flow.length - 1 && (
                          <ArrowRight
                            size={14}
                            className="mx-1.5 text-signal"
                            aria-hidden="true"
                          />
                        )}
                      </li>
                    ))}
                  </ol>

                  <p className="label mt-6">{project.tech.join("  /  ")}</p>

                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {href && (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="press group inline-flex min-h-12 items-center gap-2 bg-ink px-5 font-medium text-paper hover:bg-signal hover:text-on-signal"
                      >
                        {project.demo ? t.projects.visit : t.projects.code}
                        <span className="sr-only">: {project.title}</span>
                        <ArrowUpRight size={18} className="nudge" aria-hidden="true" />
                      </a>
                    )}
                    {project.demo?.includes("onrender.com") && (
                      <p className="text-sm text-muted">{c.wake}</p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
