import Link from "next/link";
import { getDictionary } from "./dictionaries";
import QuoteCard from "@/components/QuoteCard";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const dict = getDictionary(lang);
  const h = dict.home;

  return (
    <>
      <section id="home" className="bg-[#0d2b4e]">
        <div className="relative isolate flex min-h-[max(100svh,46rem)] overflow-hidden bg-[#0d2b4e] text-white lg:min-h-svh">
          <div className="absolute inset-x-0 top-0 -z-20 h-[52%] overflow-hidden lg:inset-0 lg:h-auto">
            <video
              className="h-full w-full max-w-none object-cover"
              src="/videos/hero-high.mp4"
              poster="/images/hero-poster-high.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden
            />
          </div>
          <div className="absolute inset-x-0 top-[22%] -z-10 h-[32%] bg-gradient-to-b from-transparent to-[#0d2b4e] lg:hidden" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 via-navy/25 to-navy/40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/70 via-transparent to-transparent" />

          <div className="mx-auto grid w-full max-w-7xl items-end gap-8 px-6 pb-10 pt-28 sm:px-10 sm:pt-32 md:px-14 lg:grid-cols-[1fr_380px]">
            <div className="flex flex-col gap-8">
              <div className="max-w-xl">
                <h1 className="hero-in text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                  {h.title}
                </h1>
                <p
                  className="hero-in mt-4 text-xl font-semibold text-gold sm:text-2xl lg:text-3xl"
                  style={{ animationDelay: "0.25s" }}
                >
                  {h.subtitle}
                </p>
                <p
                  className="hero-in mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
                  style={{ animationDelay: "0.5s" }}
                >
                  {h.intro}
                </p>
              </div>
              <div
                className="hero-in flex flex-col gap-3 sm:flex-row sm:gap-4"
                style={{ animationDelay: "0.75s" }}
              >
                <Link
                  href={`/${lang}#contact`}
                  className="lift rounded-full bg-gold px-8 py-3 text-center font-semibold text-navy hover:brightness-110"
                >
                  {h.cta}
                </Link>
                <Link
                  href={`/${lang}#services`}
                  className="lift rounded-full border border-white/50 bg-white/10 px-8 py-3 text-center font-semibold backdrop-blur hover:bg-white/20"
                >
                  {h.ctaServices}
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <QuoteCard
                labels={h.quote}
                services={dict.services.items.map((i) => i.title)}
              />
            </div>
          </div>
        </div>
      </section>

      <AboutSection dict={dict} />
      <ServicesSection dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
