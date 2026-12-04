"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";

const locales: Locale[] = ["pt", "en", "es"];
const localeNames = { pt: "Português", en: "English", es: "Español" };

const toggleTheme = () => {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  const dark = root.classList.toggle("dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", dark ? "#0d0e0d" : "#f2f0ea");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
  // Force a style flush, then give transitions back.
  void root.offsetHeight;
  root.classList.remove("theme-switching");
};

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const { locale, setLocale, t, c } = useLanguage();

  // Order follows the page; labels keep the indexes of `t.header.nav`.
  const items = [
    { id: "experiencia", label: t.header.nav[1] },
    { id: "projetos", label: t.header.nav[2] },
    { id: "habilidades", label: t.header.nav[4] },
    { id: "formacao", label: t.header.nav[3] },
    { id: "contato", label: t.header.nav[5] },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band in the upper part of the viewport decides the section.
      { rootMargin: "-35% 0px -64% 0px" },
    );
    document
      .querySelectorAll("section[id], footer[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const languages = (
    <div role="group" aria-label={t.header.language} className="flex">
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={localeNames[code]}
          aria-pressed={locale === code}
          onClick={() => setLocale(code)}
          className="press label min-h-11 min-w-9 uppercase aria-pressed:text-ink aria-pressed:underline aria-pressed:decoration-signal aria-pressed:decoration-2 aria-pressed:underline-offset-8"
        >
          {code}
        </button>
      ))}
    </div>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {c.skip}
      </a>
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a
          href="#sobre"
          aria-label={t.header.home}
          onClick={() => setIsMenuOpen(false)}
          className="press flex min-h-11 items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="size-2 bg-signal" aria-hidden="true" />
          Kayky Matos
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className="press py-2 text-sm text-muted hover:text-ink aria-[current]:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden sm:block">{languages}</div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={c.theme}
            title={c.theme}
            className="press grid size-11 place-items-center text-muted hover:text-ink"
          >
            <Sun size={18} className="hidden dark:block" aria-hidden="true" />
            <Moon size={18} className="dark:hidden" aria-hidden="true" />
          </button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="menu"
            className="press grid size-11 place-items-center lg:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav
        id="menu"
        data-open={isMenuOpen}
        className="menu absolute inset-x-0 top-full border-b border-line bg-paper lg:hidden"
      >
        <div className="shell pb-4">
          {items.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsMenuOpen(false)}
              className="press flex items-baseline gap-4 border-b border-line py-4 text-2xl tracking-tight"
            >
              <span className="label">0{index + 1}</span>
              {item.label}
            </a>
          ))}
          <div className="pt-3 sm:hidden">{languages}</div>
        </div>
      </nav>
    </header>
  );
};
