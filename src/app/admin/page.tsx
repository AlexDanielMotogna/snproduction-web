import { UploadPreview } from "@/components/admin/upload-preview";
import { categories, countMedia } from "@/lib/mock-data";

export default function AdminDashboard() {
  const totalSubs = categories.reduce(
    (n, c) => n + c.subcategories.length,
    0,
  );
  const totalMedia = categories.reduce((n, c) => n + countMedia(c), 0);

  const stats = [
    { label: "Bereiche", value: categories.length },
    { label: "Kollektionen", value: totalSubs },
    { label: "Dateien", value: totalMedia },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Main column */}
      <div className="space-y-8 lg:col-span-2">
        <section>
          <div className="grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-carbon-800 bg-carbon-850 p-5"
              >
                <p className="text-2xl font-semibold text-white">{s.value}</p>
                <p className="mt-1 text-sm text-ash-400">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Inhalte hochladen
          </h2>
          <UploadPreview />
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold text-white">
            Struktur
          </h2>
          <div className="space-y-3">
            {categories.map((c) => (
              <div
                key={c.slug}
                className="rounded-xl border border-carbon-800 bg-carbon-850 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-ash-200">{c.name}</p>
                  <span className="text-xs text-ash-400">
                    {c.subcategories.length} Kollektionen
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.subcategories.map((s) => (
                    <span
                      key={s.slug}
                      className="rounded-md border border-carbon-700 bg-carbon-800 px-2.5 py-1 text-xs text-ash-300"
                    >
                      {s.name} · {s.media.length}
                    </span>
                  ))}
                  <button
                    type="button"
                    className="rounded-md border border-dashed border-carbon-700 px-2.5 py-1 text-xs text-ash-400 transition-colors hover:border-accent hover:text-accent"
                  >
                    + Kollektion
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="w-full rounded-xl border border-dashed border-carbon-700 px-4 py-3 text-sm text-ash-400 transition-colors hover:border-accent hover:text-accent"
            >
              + Neuer Bereich
            </button>
          </div>
        </section>
      </div>

      {/* Side column */}
      <aside className="space-y-4">
        <div className="rounded-xl border border-carbon-800 bg-carbon-900 p-5">
          <h3 className="text-sm font-semibold text-white">
            So funktioniert der Upload
          </h3>
          <ol className="mt-3 space-y-2 text-sm text-ash-400">
            <li>1. Du wählst Fotos/Videos aus.</li>
            <li>2. Upload direkt zu Cloudflare R2 / Stream.</li>
            <li>3. Videos werden automatisch ins Streaming-Format umgewandelt.</li>
            <li>4. Bereich wählen und veröffentlichen.</li>
          </ol>
          <p className="mt-4 rounded-md bg-carbon-850 p-3 text-xs text-ash-400">
            In dieser Vorschau wird nichts hochgeladen oder gespeichert – wir
            nutzen Beispieldaten. Die echte Anbindung kommt in Phase 2.
          </p>
        </div>
      </aside>
    </div>
  );
}
