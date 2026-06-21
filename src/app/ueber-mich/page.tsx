import type { Metadata } from "next";
import Image from "next/image";
import { Camera, Clapperboard, Smartphone } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { buttonVariants } from "@/components/ui/button";
import { ContactButton } from "@/components/contact-button";

export const metadata: Metadata = {
  title: "Über mich",
  description:
    "Hinter SN Production: Fotografie & Videografie für Events, Privat, Business und Unternehmen.",
};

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
    text: "Social-Media-Content, Reels und Markeninhalte, optimiert für Instagram & TikTok.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <Breadcrumb items={[{ label: "Start", href: "/" }, { label: "Über mich" }]} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="label">Über mich</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Hinter der Kamera
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ash-300">
            SN Production steht für Fotografie und Videografie, die den Moment
            einfängt und in Content verwandelt, der bewegt. Wir arbeiten mit
            Veranstaltern, Privatpersonen und Unternehmen.
          </p>
          <p className="mt-4 leading-relaxed text-ash-400">
            {/* Platzhalter-Text – wird durch den echten Text ersetzt. */}
            Vom Sportevent am Wochenende über das private Shooting bis zum
            Social-Media-Content für dein Unternehmen: Wir kümmern uns um
            Aufnahme, Fotografie und Schnitt und liefern dir das Material
            fertig zum Teilen.
          </p>

          <ContactButton className={buttonVariants({ className: "mt-8" })}>
            Lass uns zusammenarbeiten
          </ContactButton>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-carbon-800">
          <Image
            src="https://picsum.photos/seed/about-portrait/800/1000"
            alt="SN Production"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {services.map(({ Icon, title, text }) => (
          <div
            key={title}
            className="rounded-xl border border-carbon-800 bg-carbon-850 p-6"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-carbon-700 bg-carbon-800 text-accent">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ash-400">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
