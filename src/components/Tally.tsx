"use client";

import { useEffect } from "react";
import Script from "next/script";

const formId = process.env.NEXT_PUBLIC_TALLY_FORM_ID;

export const tallyEnabled = Boolean(formId);

type TallyApi = {
  loadEmbeds: () => void;
  openPopup: (id: string, options?: Record<string, unknown>) => void;
};

function tally() {
  return (window as unknown as { Tally?: TallyApi }).Tally;
}

export function openTallyPopup(hiddenFields: Record<string, string>) {
  if (!formId) return;
  tally()?.openPopup(formId, {
    layout: "modal",
    width: 640,
    overlay: true,
    autoClose: 3000,
    hiddenFields,
  });
}

export function TallyScript() {
  if (!formId) return null;
  return (
    <Script
      src="https://tally.so/widgets/embed.js"
      strategy="lazyOnload"
      onLoad={() => tally()?.loadEmbeds()}
    />
  );
}

export function TallyEmbed({
  title,
  fallback,
}: {
  title: string;
  fallback: string;
}) {
  useEffect(() => {
    tally()?.loadEmbeds();
  }, []);

  if (!formId) {
    return (
      <p className="mt-8 rounded-lg border border-dashed border-slate-300 p-6 text-slate-600">
        {fallback}
      </p>
    );
  }

  return (
    <iframe
      data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
      loading="lazy"
      width="100%"
      height="480"
      title={title}
      className="mt-6 block border-0"
    />
  );
}
