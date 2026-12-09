"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

const SECTIONS = [
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "sobre-mi", label: "Sobre mí" },
];

type ThemeChoice = "light" | "dark" | "system";

const THEME_ORDER: ThemeChoice[] = ["light", "dark", "system"];
const THEME_LABEL: Record<ThemeChoice, string> = {
  light: "Tema claro",
  dark: "Tema oscuro",
  system: "Tema del sistema",
};

function applyTheme(choice: ThemeChoice) {
  const dark =
    choice === "dark" || (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("themechange", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("themechange", onChange);
  };
}

function readTheme(): ThemeChoice {
  const saved = localStorage.getItem("theme");
  return saved === "light" || saved === "dark" ? saved : "system";
}

function ThemeToggle() {
  const choice = useSyncExternalStore(subscribeTheme, readTheme, () => "system" as ThemeChoice);

  useEffect(() => {
    if (choice !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [choice]);

  const next = THEME_ORDER[(THEME_ORDER.indexOf(choice) + 1) % THEME_ORDER.length];
  const Icon = choice === "light" ? Sun : choice === "dark" ? Moon : Monitor;

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`${THEME_LABEL[choice]}. Cambiar a ${THEME_LABEL[next].toLowerCase()}`}
      title={THEME_LABEL[choice]}
      onClick={() => {
        if (next === "system") localStorage.removeItem("theme");
        else localStorage.setItem("theme", next);
        applyTheme(next);
        window.dispatchEvent(new Event("themechange"));
      }}
    >
      <Icon aria-hidden="true" strokeWidth={1.75} />
    </button>
  );
}

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const hero = document.getElementById("inicio");
    if (hero) observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-nav">
      <nav aria-label="Secciones">
        {SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={active === section.id ? "true" : undefined}
          >
            {section.label}
          </a>
        ))}
        <a href="mailto:tomiescalantte@gmail.com">Contacto</a>
        <span className="nav-divider" aria-hidden="true" />
        <ThemeToggle />
      </nav>
    </header>
  );
}
