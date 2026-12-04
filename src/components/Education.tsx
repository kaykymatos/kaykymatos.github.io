"use client";

import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const education = [
  { institution: "Etec Martinho Di Ciero", period: "2020 - 2021" },
  {
    institution: "Centro Universitário Nossa Senhora do Patrocínio (CEUNSP)",
    period: "2023 - 2024",
  },
];

export const Education = () => {
  const { t } = useLanguage();

  return (
    <section id="formacao" className="shell py-24 sm:py-32">
      <SectionHeading index="04" title={t.education.title} />

      <ol>
        {education.map((item, index) => (
          <li
            key={item.institution}
            className="grid gap-3 border-t border-line py-8 lg:grid-cols-12 lg:gap-8"
          >
            <p className="label lg:col-span-4">{item.period}</p>
            <div className="lg:col-span-8">
              <h3 className="text-balance text-2xl font-medium tracking-[-0.02em]">
                {t.education.entries[index].title}
              </h3>
              <p className="mt-2 text-muted">{item.institution}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
