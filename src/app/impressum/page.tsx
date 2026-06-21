import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
      <Breadcrumb items={[{ label: "Start", href: "/" }, { label: "Impressum" }]} />

      <header className="mt-8 mb-10">
        <p className="label">Rechtliches</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Impressum
        </h1>
      </header>

      {/* Platzhalter  mit den echten Angaben gemäß §5 ECG / §25 MedienG ersetzen. */}
      <div className="space-y-6 text-sm leading-relaxed text-ash-300">
        <section>
          <h2 className="font-display text-base font-semibold text-white">
            Medieninhaber & Diensteanbieter
          </h2>
          <p className="mt-2 text-ash-400">
            SN Production
            <br />
            [Vor- und Nachname / Firmenname]
            <br />
            [Adresse, PLZ Ort]
            <br />
            Österreich
          </p>
        </section>

        <section>
          <h2 className="font-display text-base font-semibold text-white">Kontakt</h2>
          <p className="mt-2 text-ash-400">
            E-Mail: hallo@sn-production.at
            <br />
            Tel.: [Telefonnummer]
          </p>
        </section>

        <section>
          <h2 className="font-display text-base font-semibold text-white">
            Unternehmensgegenstand
          </h2>
          <p className="mt-2 text-ash-400">Fotografie & Videografie.</p>
        </section>

        <p className="rounded-md border border-carbon-800 bg-carbon-900 p-4 text-xs text-ash-400">
          Platzhalter-Seite. Bitte mit den rechtlich erforderlichen Angaben
          (UID, GISA/Firmenbuchnummer, Aufsichtsbehörde etc.) vervollständigen.
        </p>
      </div>
    </div>
  );
}
