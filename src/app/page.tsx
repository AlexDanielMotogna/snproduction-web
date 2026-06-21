import Link from "next/link";
import { ArrowRight, Camera, Clapperboard, Mail, Smartphone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CategoryCard } from "@/components/category-card";
import { ContactButton } from "@/components/contact-button";
import { HeroCarousel } from "@/components/hero-carousel";
import { countMedia, getCategories, getHeroImages } from "@/lib/data";

const services = [
  {
    Icon: Clapperboard,
    title: "Event-Fotografie & Aftermovies",
    text: "Wir begleiten dein Event und liefern Fotos sowie cinematische Aftermovies.",
  },
  {
    Icon: Camera,
    title: "Fotoshootings für Privat & Business",
    text: "Porträt, Familie, Headshots und Imagebilder – authentisch und professionell.",
  },
  {
    Icon: Smartphone,
    title: "Content für Unternehmen",
    text: "Social-Media-Content, Reels und Markeninhalte für Instagram & TikTok.",
  },
  {
    Icon: Mail,
    title: "Anfragen via WhatsApp, Anruf oder E-Mail",
    text: "Schreib oder ruf uns an – wir melden uns so schnell wie möglich.",
    contact: true,
  },
];

export default async function HomePage() {
  const [categories, heroImages] = await Promise.all([
    getCategories(),
    getHeroImages(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="bg-carbon-radial bg-grain relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="label">Fotografie · Videografie · Social Media</p>
            <h1 className="mt-6 text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
              Wir halten jeden
              <br />
              Moment fest.
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ash-300">
              Event-Fotografie & Aftermovies, Fotoshootings für Privat & Business
              und Content für Unternehmen  aus Österreich.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/portfolio" className={buttonVariants()}>
                Portfolio ansehen
              </Link>
              <ContactButton className={buttonVariants({ variant: "secondary" })}>
                Kontakt
              </ContactButton>
            </div>
          </div>

          {/* 3D coverflow carousel */}
          <div className="mt-16 pb-24">
            <HeroCarousel images={heroImages} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-end justify-between border-b border-carbon-800 pb-5">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-sm tabular-nums text-ash-400">00</span>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Leistungen
              </h2>
            </div>
            <p className="hidden max-w-xs text-right text-sm text-ash-400 sm:block">
              Von der Aufnahme bis zum fertigen Schnitt  alles aus einer Hand.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ Icon, title, text, contact }, i) => {
              const cardClass =
                "group relative flex flex-col overflow-hidden rounded-2xl border border-carbon-800 bg-carbon-900/40 p-6 text-left transition-all duration-500 hover:-translate-y-1 hover:border-carbon-600";
              const content = (
                <>
                  {/* Ghost index */}
                  <span className="pointer-events-none absolute -right-1 -top-3 select-none font-display text-7xl font-bold text-carbon-800/80 transition-colors duration-500 group-hover:text-carbon-700">
                    0{i + 1}
                  </span>

                  <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-carbon-700 bg-carbon-850 text-ash-200 transition-colors duration-500 group-hover:border-ash-300">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>

                  <h3 className="relative mt-6 font-display text-lg font-semibold leading-snug text-white">
                    {title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ash-400">
                    {text}
                  </p>

                  {contact && (
                    <span className="relative mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ash-200">
                      Kontakt
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  )}

                  {/* Growing baseline */}
                  <span className="absolute inset-x-0 bottom-0 h-px w-0 bg-ash-200/70 transition-all duration-500 group-hover:w-full" />
                </>
              );

              return contact ? (
                <ContactButton key={title} className={cardClass}>
                  {content}
                </ContactButton>
              ) : (
                <div key={title} className={cardClass}>
                  {content}
                </div>
              );
            })}
          </div>
      </section>

      {/* Categories */}
      <section
        id="kollektionen"
        className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mb-10 flex items-end justify-between border-b border-carbon-800 pb-5">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-sm tabular-nums text-ash-400">01</span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Arbeiten
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="text-sm text-ash-400 underline-offset-4 transition-colors hover:text-ash-200 hover:underline"
          >
            Alle ansehen
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              href={`/${category.slug}`}
              name={category.name}
              description={category.description}
              coverUrl={category.coverUrl}
              meta={`${category.subcategories.length} Kollektionen · ${countMedia(
                category,
              )} Dateien`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
