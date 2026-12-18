import Image from "next/image";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";

export default function Footer({
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="isolate bg-navy text-sm text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-10 text-center">
        <Image
          src="/images/logo-africa-light.png"
          alt="Africa Marine Industry"
          width={708}
          height={355}
          className="h-28 w-auto"
        />
        <p className="mt-4 font-semibold text-gold">{dict.footer.tagline}</p>
        <p className="mt-2">
          © 2026 Africa Marine Industry. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
