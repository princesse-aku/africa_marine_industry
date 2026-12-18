"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher({
  lang,
  label,
  onDark = false,
}: {
  lang: string;
  label: string;
  onDark?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const target = lang === "fr" ? "en" : "fr";
  const href = pathname.replace(new RegExp(`^/${lang}`), `/${target}`);

  return (
    <Link
      href={href}
      onClick={(e) => {
        if (window.location.hash) {
          e.preventDefault();
          router.push(`${href}${window.location.hash}`);
        }
      }}
      className={`rounded border px-2 py-1 text-xs font-bold transition-colors ${
        onDark
          ? "border-white/70 text-white hover:bg-white hover:text-navy"
          : "border-gold text-navy hover:bg-gold"
      }`}
    >
      {label}
    </Link>
  );
}
