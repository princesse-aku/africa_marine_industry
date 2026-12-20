"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import NavMenu, { type NavLink } from "./NavMenu";

export default function Header({
  lang,
  links,
  languageLabel,
  menuLabel,
}: {
  lang: string;
  links: NavLink[];
  languageLabel: string;
  menuLabel: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [links]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 isolate z-50 text-white transition-all duration-300 ${
        solid
          ? `${open ? "bg-navy" : "bg-navy/95 backdrop-blur-md"} shadow-lg shadow-navy/20`
          : "bg-gradient-to-b from-navy/80 via-navy/40 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-2 px-3 sm:h-24 sm:gap-3 sm:px-4">
        <Link
          href={`/${lang}#home`}
          aria-label="Africa Marine Industry"
          onClick={(e) => {
            setOpen(false);
            const el = document.getElementById("home");
            if (el) {
              e.preventDefault();
              el.scrollIntoView({ behavior: "smooth" });
              history.replaceState(null, "", "#home");
            }
          }}
          className="shrink-0"
        >
          <Image
            src="/images/logo.png"
            alt="Africa Marine Industry"
            width={992}
            height={489}
            priority
            className="h-9 w-auto max-w-none drop-shadow-[0_2px_8px_rgba(10,31,61,0.6)] sm:h-12"
          />
        </Link>
        <NavMenu
          links={links}
          lang={lang}
          languageLabel={languageLabel}
          menuLabel={menuLabel}
          open={open}
          setOpen={setOpen}
          onDark
          active={active}
        />
      </div>
    </header>
  );
}
