import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDictionary, hasLocale, locales } from "./dictionaries";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { TallyScript } from "@/components/Tally";

const inter = localFont({
  src: "../../fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      languages: { fr: "/fr", en: "/en" },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header
          lang={lang}
          languageLabel={dict.nav.language}
          menuLabel={dict.nav.menu}
          links={[
            { id: "home", href: `/${lang}#home`, label: dict.nav.home },
            { id: "about", href: `/${lang}#about`, label: dict.nav.about },
            { id: "services", href: `/${lang}#services`, label: dict.nav.services },
            { id: "contact", href: `/${lang}#contact`, label: dict.nav.contact },
          ]}
        />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
        <TallyScript />
      </body>
    </html>
  );
}
