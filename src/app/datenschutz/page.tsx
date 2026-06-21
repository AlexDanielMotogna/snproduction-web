import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
      <Breadcrumb items={[{ label: "Start", href: "/" }, { label: "Datenschutz" }]} />

      <header className="mt-8 mb-10">
        <p className="label">Rechtliches</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Datenschutz
        </h1>
      </header>

      {/* Platzhalter  mit einer DSGVO-konformen Datenschutzerklärung ersetzen. */}
      <div className="space-y-6 text-sm leading-relaxed text-ash-300">
        <p className="text-ash-400">
          Der Schutz deiner persönlichen Daten ist uns wichtig. Wir verarbeiten
          deine Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen
          (DSGVO, TKG 2003).
        </p>

        <section>
          <h2 className="font-display text-base font-semibold text-white">Kontakt</h2>
          <p className="mt-2 text-ash-400">
            Wenn du uns per Formular oder E-Mail kontaktierst, werden deine
            Angaben zur Bearbeitung der Anfrage gespeichert.
          </p>
        </section>

        <p className="rounded-md border border-carbon-800 bg-carbon-900 p-4 text-xs text-ash-400">
          Platzhalter-Seite. Bitte durch eine vollständige, DSGVO-konforme
          Datenschutzerklärung ersetzen (Verantwortlicher, Rechtsgrundlagen,
          Hosting, Cookies, Betroffenenrechte etc.).
        </p>
      </div>
    </div>
  );
}
