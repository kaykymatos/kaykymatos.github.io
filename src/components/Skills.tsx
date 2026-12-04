"use client";

import { usedIn } from "@/data/content";
import { skillsData } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

export const Skills = () => {
  const { t, c } = useLanguage();

  return (
    <section id="habilidades" className="shell py-24 sm:py-32">
      <SectionHeading index="03" title={t.skills.title} />

      <div>
        {skillsData.map((category) => (
          <div
            key={category.title}
            className="grid gap-5 border-t border-line py-8 lg:grid-cols-12 lg:gap-8"
          >
            <h3 className="label lg:col-span-4">
              {
                t.skills.categories[
                  category.title as keyof typeof t.skills.categories
                ]
              }
            </h3>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-6 min-[26rem]:grid-cols-2 sm:grid-cols-3 lg:col-span-8">
              {category.skills.map((skill) => (
                <li key={skill.name}>
                  <p className="text-xl font-medium tracking-[-0.02em] sm:text-2xl">
                    {t.skills.names[
                      skill.name as keyof typeof t.skills.names
                    ] ?? skill.name}
                  </p>
                  {usedIn[skill.name] && (
                    <p className="mt-1 font-mono text-xs text-muted">
                      <span className="sr-only">{c.usedIn}: </span>
                      {usedIn[skill.name].join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
