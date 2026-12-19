import type { Dictionary } from "@/app/[lang]/dictionaries";
import Reveal from "./Reveal";

export default function AboutSection({ dict }: { dict: Dictionary }) {
  const a = dict.about;

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-white sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
        <Reveal>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{a.title}</h2>
          <div className="mt-3 h-1 w-16 rounded bg-gold" />
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-slate-700">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-12 rounded-lg bg-sea p-8">
            <h3 className="text-2xl font-bold text-ocean">{a.missionTitle}</h3>
            <p className="mt-3 text-slate-700">{a.mission}</p>
          </div>
        </Reveal>

        <Reveal>
          <h3 className="mt-12 text-2xl font-bold text-navy">{a.valuesTitle}</h3>
        </Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 120}>
              <div className="lift h-full rounded-lg border-t-4 border-gold bg-white p-6 shadow">
                <h4 className="font-semibold text-ocean">{v.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
