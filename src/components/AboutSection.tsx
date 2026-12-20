import Image from "next/image";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import aboutImage from "@/images/about-port.jpg";
import Reveal from "./Reveal";
import ValuesPanels from "./ValuesPanels";

export default function AboutSection({ dict }: { dict: Dictionary }) {
  const a = dict.about;

  return (
    <section id="about" className="scroll-mt-20 sm:scroll-mt-24">
      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <h2 className="text-3xl font-bold text-navy sm:text-4xl">
                  {a.title}
                </h2>
                <div className="mt-3 h-1 w-16 rounded bg-gold" />
              </Reveal>
              <Reveal delay={150}>
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">
                  <p>{a.p1}</p>
                  <p>{a.p2}</p>
                </div>
              </Reveal>
              <Reveal delay={250}>
                <div className="mt-8 rounded-xl border-l-4 border-gold bg-sea p-6">
                  <h3 className="text-xl font-bold text-ocean">
                    {a.missionTitle}
                  </h3>
                  <p className="mt-2 text-slate-700">{a.mission}</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sea shadow-xl">
                <Image
                  src={aboutImage}
                  alt={a.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <Reveal>
            <h3 className="text-center text-3xl font-bold sm:text-4xl">
              {a.valuesTitle}
            </h3>
            <div className="mx-auto mt-3 h-1 w-16 rounded bg-gold" />
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-12">
              <ValuesPanels values={a.values} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
