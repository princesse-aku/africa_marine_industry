import type { Dictionary } from "@/app/[lang]/dictionaries";
import { TallyEmbed } from "./Tally";
import Reveal from "./Reveal";

export default function ContactSection({ dict }: { dict: Dictionary }) {
  const c = dict.contact;

  return (
    <section id="contact" className="scroll-mt-16 bg-white sm:scroll-mt-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:py-24 md:grid-cols-3">
        <Reveal className="min-w-0 md:col-span-2">
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">{c.title}</h2>
          <div className="mt-3 h-1 w-16 rounded bg-gold" />
          <p className="mt-4 text-lg text-slate-700">{c.intro}</p>
          <TallyEmbed title={c.title} fallback={c.formUnavailable} />
        </Reveal>
        <Reveal delay={200} className="min-w-0">
          <aside className="h-fit rounded-lg bg-sea p-6">
            <h3 className="text-xl font-bold text-ocean">{c.infoTitle}</h3>
            <ul className="mt-4 space-y-3 text-slate-700 [overflow-wrap:anywhere]">
              <li>{c.address}</li>
              <li>{c.emailValue}</li>
              <li>{c.phoneValue}</li>
            </ul>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
