"use client";

import { useState } from "react";
import { openTallyPopup, tallyEnabled } from "./Tally";

type Labels = {
  title: string;
  subtitle: string;
  service: string;
  servicePlaceholder: string;
  name: string;
  email: string;
  send: string;
  sent: string;
};

const field =
  "mt-1 w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/60 focus:border-gold focus:outline-none";

export default function QuoteCard({
  labels,
  services,
}: {
  labels: Labels;
  services: string[];
}) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="hero-in w-full rounded-2xl border border-white/20 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md"
      style={{ animationDelay: "0.6s" }}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const values = {
          service: String(data.get("service") ?? ""),
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
        };
        if (tallyEnabled) openTallyPopup(values);
        else setSent(true);
      }}
    >
      <h2 className="text-xl font-bold">{labels.title}</h2>
      <p className="mt-1 text-sm text-white/70">{labels.subtitle}</p>

      <label className="mt-5 block text-xs font-medium uppercase tracking-wide text-white/80">
        {labels.service}
        <select
          required
          name="service"
          defaultValue=""
          className={`${field} [&>option]:text-navy`}
        >
          <option value="" disabled>
            {labels.servicePlaceholder}
          </option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="mt-3 block text-xs font-medium uppercase tracking-wide text-white/80">
        {labels.name}
        <input required name="name" className={field} />
      </label>
      <label className="mt-3 block text-xs font-medium uppercase tracking-wide text-white/80">
        {labels.email}
        <input required type="email" name="email" className={field} />
      </label>

      <button
        type="submit"
        className="lift mt-5 w-full rounded-full bg-gold px-6 py-3 font-semibold text-navy hover:brightness-110"
      >
        {labels.send}
      </button>
      {sent && <p className="mt-3 text-sm text-green-300">{labels.sent}</p>}
    </form>
  );
}
