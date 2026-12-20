"use client";

import { useState } from "react";
import Image from "next/image";
import professionalism from "@/images/value-professionnalisme.jpg";
import safety from "@/images/value-securite.jpg";
import integrity from "@/images/value-integrite.jpg";
import excellence from "@/images/value-excellence.jpg";

type Value = { title: string; text: string };

const photos = [
  { src: professionalism, position: "50% 35%" },
  { src: safety, position: "40% 30%" },
  { src: integrity, position: "50% 40%" },
  { src: excellence, position: "50% 75%" },
];

const iconProps = {
  width: 26,
  height: 26,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const icons = [
  <svg key="pro" {...iconProps}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M3 13h18" />
  </svg>,
  <svg key="safe" {...iconProps}>
    <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  <svg key="integrity" {...iconProps}>
    <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />
  </svg>,
  <svg key="excellence" {...iconProps}>
    <circle cx="12" cy="9" r="5" />
    <path d="m9 13.5-1.5 7 4.5-2.5 4.5 2.5-1.5-7" />
  </svg>,
];

export default function ValuesPanels({ values }: { values: Value[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3 lg:h-[26rem] lg:flex-row">
      {values.map((v, i) => {
        const open = active === i;
        return (
          <button
            key={v.title}
            type="button"
            aria-expanded={open}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={`group relative overflow-hidden rounded-2xl text-left text-white transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:h-auto ${
              open ? "h-72 lg:flex-[3]" : "h-28 lg:flex-1"
            }`}
          >
            <Image
              src={photos[i % photos.length].src}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: photos[i % photos.length].position }}
            />
            <span
              className={`absolute inset-0 transition-colors duration-500 ${
                open ? "bg-navy/50" : "bg-navy/80"
              }`}
            />
            <span className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy/90 to-transparent" />
            <span
              className={`absolute inset-x-0 bottom-0 h-1 bg-gold transition-opacity duration-500 ${
                open ? "opacity-100" : "opacity-0"
              }`}
            />

            <span className="relative flex h-full flex-col justify-between p-5 sm:p-6">
              <span className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                    open
                      ? "border-gold bg-gold text-navy"
                      : "border-gold/60 text-gold"
                  }`}
                >
                  {icons[i % icons.length]}
                </span>
                <span className="text-sm font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>

              <span className="block">
                <span
                  className={`block font-semibold leading-tight drop-shadow transition-all duration-500 ${
                    open ? "text-2xl sm:text-3xl" : "text-base lg:text-lg"
                  }`}
                >
                  {v.title}
                </span>
                <span
                  className={`mt-3 block max-w-md text-base leading-relaxed text-white/90 transition-all duration-500 ${
                    open ? "" : "lg:hidden"
                  } ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-2 opacity-0"
                  }`}
                >
                  {v.text}
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
