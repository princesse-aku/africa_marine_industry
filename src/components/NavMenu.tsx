"use client";

import { useEffect } from "react";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

export type NavLink = { id: string; href: string; label: string };

function scrollToSection(e: React.MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

export default function NavMenu({
  links,
  lang,
  languageLabel,
  menuLabel,
  open,
  setOpen,
  onDark,
  active,
}: {
  links: NavLink[];
  lang: string;
  languageLabel: string;
  menuLabel: string;
  open: boolean;
  setOpen: (value: boolean) => void;
  onDark: boolean;
  active: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const bar = onDark ? "bg-white" : "bg-navy";
  const hover = onDark ? "hover:text-gold" : "hover:text-ocean";
  const current = onDark ? "text-gold" : "text-ocean";

  return (
    <>
      <nav className="hidden items-center gap-5 text-sm font-medium sm:flex">
        {links.map((l) => (
          <Link
            key={l.id}
            href={l.href}
            onClick={(e) => scrollToSection(e, l.id)}
            className={`${hover} ${active === l.id ? current : ""}`}
          >
            {l.label}
          </Link>
        ))}
        <LanguageSwitcher lang={lang} label={languageLabel} onDark={onDark} />
      </nav>

      <div className="flex items-center gap-3 sm:hidden">
        <LanguageSwitcher lang={lang} label={languageLabel} onDark={onDark} />
        <button
          type="button"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border ${
            onDark ? "border-white/40" : "border-navy/20"
          }`}
        >
          <span
            className={`block h-0.5 w-5 ${bar} transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 ${bar} transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 ${bar} transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full bg-navy text-white shadow-xl transition-all duration-300 sm:hidden ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="px-4 pb-4 pt-1">
          {links.map((l) => (
            <li key={l.id} className="border-t border-white/10">
              <Link
                href={l.href}
                onClick={(e) => {
                  scrollToSection(e, l.id);
                  setOpen(false);
                }}
                className={`block py-4 text-lg font-medium hover:text-gold ${
                  active === l.id ? "text-gold" : ""
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
