"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { links } from "@/data/content";
import { useLanguage } from "./LanguageProvider";

export const Contact = () => {
  const { t, c } = useLanguage();

  return (
    <footer id="contato" className="border-t border-line bg-raised">
      <div className="shell flex min-h-[80svh] flex-col justify-between gap-16 pb-8 pt-24">
        <div>
          <p className="label mb-6">05 — {t.contact.title}</p>
          <h2 className="display text-balance text-[clamp(3.5rem,12vw,10rem)]">
            {c.closing}
          </h2>
          <p className="mt-8 max-w-md leading-relaxed text-muted">
            {t.contact.description}
          </p>
        </div>

        <ul className="border-t border-line">
          {[
            [t.contact.link, links.linktree],
            ["LinkedIn", links.linkedin],
            ["GitHub", links.github],
          ].map(([name, href]) => (
            <li key={href} className="border-b border-line">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="press group flex items-center justify-between py-5 text-3xl font-medium tracking-[-0.025em] hover:text-signal sm:text-5xl"
              >
                {name}
                <ArrowUpRight className="nudge size-7 sm:size-9" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-4">
          <p className="label">Kayky Matos</p>
          <a
            href="#sobre"
            className="press label inline-flex min-h-11 items-center gap-2 hover:text-ink"
          >
            {c.backToTop}
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
