import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";
import eestockImage from "../assets/projects/eestock.png";
import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "./LanguageProvider";

const projects = [
  {
    title: "E-ESTOCK",
    image: eestockImage,
    tech: ["ASPNET.CORE", "C#", "SQLServer"],
    demo: null,
    github: "https://github.com/kaykymatos/TCC",
  },
  {
    title: "Simulinvest",
    image: null,
    tech: ["Angular", "TypeScript"],
    demo: "https://simuleinvest.onrender.com/",
    github: null,
  },
  {
    title: "StructBill",
    image: null,
    tech: ["React", "TypeScript", "C#"],
    demo: "https://structbill.onrender.com/",
    github: null,
  },
];

export const Projects = () => {
  const { t } = useLanguage();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const navigationFrameRef = useRef<number | null>(null);
  const getProjectEntry = (index: number) =>
    t.projects.entries[index] ?? t.projects.fallbackEntry;
  const navigateProjects = (direction: -1 | 1) => {
    const track = trackRef.current;
    const marquee = marqueeRef.current;

    if (!track || !marquee) return;

    const animation = track.getAnimations()[0];
    const duration = animation?.effect?.getTiming().duration;

    if (animation && typeof duration === "number") {
      if (navigationFrameRef.current !== null) {
        cancelAnimationFrame(navigationFrameRef.current);
      }

      const currentTime =
        typeof animation.currentTime === "number" ? animation.currentTime : 0;
      const step = duration / projects.length;
      const startTime =
        direction < 0 && currentTime < step
          ? currentTime + duration
          : currentTime;
      const targetTime = startTime + direction * step;
      const startedAt = performance.now();

      animation.pause();
      animation.currentTime = startTime;

      const animateNavigation = (now: number) => {
        const progress = Math.min((now - startedAt) / 600, 1);
        const easedProgress =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        animation.currentTime =
          startTime + (targetTime - startTime) * easedProgress;

        if (progress < 1) {
          navigationFrameRef.current =
            requestAnimationFrame(animateNavigation);
        } else {
          navigationFrameRef.current = null;
          animation.play();
        }
      };

      navigationFrameRef.current = requestAnimationFrame(animateNavigation);
      return;
    }

    const projectSet = track.querySelector<HTMLElement>(
      '.project-marquee-set[aria-hidden="false"]',
    );
    const firstProject =
      projectSet?.querySelector<HTMLElement>('[role="group"]');

    if (!projectSet || !firstProject) return;

    const gap = Number.parseFloat(getComputedStyle(projectSet).columnGap) || 0;
    const distance = firstProject.getBoundingClientRect().width + gap;
    const maxScroll = marquee.scrollWidth - marquee.clientWidth;
    const nextScroll = marquee.scrollLeft + direction * distance;
    const targetScroll =
      direction > 0
        ? marquee.scrollLeft >= maxScroll - distance / 2
          ? 0
          : Math.min(nextScroll, maxScroll)
        : marquee.scrollLeft <= distance / 2
          ? maxScroll
          : Math.max(nextScroll, 0);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";

    marquee.scrollTo({
      left: targetScroll,
      behavior,
    });
  };

  return (
    <section id="projetos" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            {t.projects.title}
          </span>
        </h2>

        <div className="w-full">
          <div
            ref={marqueeRef}
            role="region"
            aria-roledescription={t.projects.carousel}
            aria-label={t.projects.title}
            className="project-marquee overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            tabIndex={0}
          >
            <div
              ref={trackRef}
              className="project-marquee-track flex w-max"
            >
              {[false, true].map((isDuplicate) => (
                <div
                  key={String(isDuplicate)}
                  className="project-marquee-set flex w-max shrink-0 gap-6 pr-6"
                  data-duplicate={isDuplicate}
                >
                  {projects.map((project, index) => (
                    <div
                      key={project.title}
                      role="group"
                      aria-roledescription={t.projects.slide}
                      aria-label={`${index + 1} / ${projects.length}: ${project.title}${isDuplicate ? ` (${t.projects.repeat})` : ""}`}
                      className="group flex w-[85vw] max-w-96 shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white/80 shadow-sm transition-colors hover:border-blue-400 sm:w-[min(44vw,24rem)] lg:w-[min(29vw,24rem)] dark:border-gray-800 dark:bg-gray-900/50 dark:hover:border-purple-500"
                    >
                      <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-950">
                        {project.demo ? (
                          <iframe
                            src={project.demo}
                            title={`${project.title} - ${getProjectEntry(index).demoTitle}`}
                            loading="lazy"
                            className="h-full w-full border-0"
                          />
                        ) : (
                          <Image
                            src={project.image ?? ""}
                            alt={`${project.title} - ${getProjectEntry(index).imageAlt}`}
                            fill
                            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 44vw, 29vw"
                            className="object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="mb-3 text-2xl font-bold">
                          {project.title}
                        </h3>
                        <p className="mb-5 leading-relaxed text-gray-700 dark:text-gray-300">
                          {getProjectEntry(index).description}
                        </p>

                        <div className="mb-6 flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-500/15 dark:text-blue-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto flex flex-wrap gap-3">
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2.5 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2"
                            >
                              <ExternalLink size={18} aria-hidden="true" />
                              {t.projects.visit}
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-800 transition-colors hover:border-blue-400 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 dark:border-gray-700 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
                            >
                              <Github size={18} aria-hidden="true" />
                              {t.projects.code}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigateProjects(-1)}
              aria-label={t.projects.previous}
              className="inline-flex size-11 items-center justify-center rounded-full border border-gray-300 text-gray-800 transition-colors hover:border-blue-400 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-gray-700 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigateProjects(1)}
              aria-label={t.projects.next}
              className="inline-flex size-11 items-center justify-center rounded-full border border-gray-300 text-gray-800 transition-colors hover:border-blue-400 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:border-gray-700 dark:text-gray-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
