import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-8 flex items-center justify-between border-b border-carbon-800 pb-5">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Verwaltung
          </h1>
          <p className="mt-1 text-sm text-ash-400">
            Vorschau (Phase 0 · Beispieldaten)
          </p>
        </div>
        <Link
          href="/"
          className="text-sm text-ash-400 transition-colors hover:text-ash-200"
        >
          ← Zurück zur Website
        </Link>
      </div>
      {children}
    </div>
  );
}
