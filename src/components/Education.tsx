import { Award, GraduationCap } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

const education = [
  {
    type: "academic",
    institution: "Etec Martinho Di Ciero",
    period: "2020 - 2021",
  },
  {
    type: "academic",
    institution: "Centro Universitário Nossa Senhora do Patrocínio (CEUNSP)",
    period: "2023 - 2024",
  },
];

export const Education = () => {
  const { t } = useLanguage();
  return (
    <section id="formacao" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            {t.education.title}
          </span>
        </h2>

        <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((item, index) => (
            <div
              key={index}
              className="p-6 dark:bg-gray-900/50 bg-white/80 backdrop-blur-lg rounded-xl border border-gray-200 dark:border-gray-800 hover:border-purple-400 dark:hover:border-purple-500 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                {item.type === "academic" ? (
                  <GraduationCap className="text-purple-500" size={24} />
                ) : (
                  <Award className="text-blue-500" size={24} />
                )}
                <span className="dark:text-gray-400 text-black">
                  {item.period}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2">
                {t.education.entries[index].title}
              </h3>
              <p className="dark:text-purple-400 text-purple-900 mb-4">
                {item.institution}
              </p>
              <p className="dark:text-gray-400 text-dark">
                {t.education.entries[index].description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
