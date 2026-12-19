import type { Dictionary } from "@/app/[lang]/dictionaries";
import Reveal from "./Reveal";

export default function ServicesSection({ dict }: { dict: Dictionary }) {
  const s = dict.services;

  return (
    <section id="services" className="scroll-mt-20 bg-sea sm:scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{s.title}</h2>
          <div className="mt-3 h-1 w-16 rounded bg-gold" />
        </Reveal>
        <Reveal delay={150}>
          <p className="mt-4 max-w-3xl text-lg text-slate-700">{s.intro}</p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 120}>
              <div className="lift h-full rounded-lg border-t-4 border-transparent bg-white p-6 shadow-sm hover:border-gold">
                <span className="text-sm font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-ocean">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
