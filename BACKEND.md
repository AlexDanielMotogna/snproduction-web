# Backend  Setup-Anleitung (Phase 1: Datenbank)

Diese Anleitung verbindet die Website mit **Supabase** (Datenbank + Login).
Solange keine Keys gesetzt sind, läuft alles weiter mit **Mock-Daten**  nichts
geht kaputt. Sobald die Keys in `.env.local` stehen, liest die Seite aus der
echten Datenbank.

## Architektur (wie es zusammenpasst)

```
UI (Seiten/Komponenten)
        │  ruft nur  →  src/lib/data.ts   (eine einzige Datenschicht)
        ▼
  data.ts entscheidet:
   ├─ Keys gesetzt?  → Supabase (Postgres)
   └─ sonst          → Mock-Daten (src/lib/mock-data.ts)
```

Die UI weiß nichts von der Datenquelle. Beim Umstieg ändert sich **nur** ob
`.env.local` ausgefüllt ist  kein UI-Code wird angefasst.

---

## Schritt 1  Supabase-Projekt erstellen

1. Auf <https://supabase.com> mit GitHub/E-Mail registrieren (kostenlos).
2. **New project** → Name `sn-production`, Region **Central EU (Frankfurt)**
   (nah an Österreich), ein **Datenbank-Passwort** vergeben (notieren!).
3. Warten, bis das Projekt bereit ist (~1–2 Min).

## Schritt 2  Schema & Startdaten anlegen

1. Im Projekt links **SQL Editor** öffnen.
2. Inhalt von [`supabase/migrations/0001_init.sql`](./supabase/migrations/0001_init.sql)
   einfügen → **Run**. (Erstellt Tabellen, Indizes, Sicherheitsregeln.)
3. Inhalt von [`supabase/seed.sql`](./supabase/seed.sql) einfügen → **Run**.
   (Legt die Bereiche & Kollektionen an.)

## Schritt 3  Keys holen

**Project Settings → API**:

| Wert dort | In `.env.local` |
|-----------|-----------------|
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| Project API keys → `anon` `public` | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| Project API keys → `service_role` (geheim!) | `SUPABASE_SERVICE_ROLE_KEY` |

## Schritt 4  Lokal eintragen

1. Datei `.env.example` nach `.env.local` kopieren.
2. Die drei Supabase-Werte eintragen.
3. Dev-Server neu starten: `npm run dev`.

→ Die Seite liest jetzt aus Supabase. Die Galerien sind zunächst **leer**
(keine Medien), bis in Phase 2 Uploads dazukommen. Bereiche & Kollektionen
erscheinen sofort.

## Schritt 5  Admin-Login (kommt als Nächstes)

- In Supabase **Authentication → Users → Add user** einen Admin anlegen
  (E-Mail + Passwort).
- Der `/admin`-Bereich wird dann per Login geschützt (Supabase Auth).
  *(Code-Schutz folgt im nächsten Schritt  aktuell ist `/admin` noch offen.)*

---

## Was schon vorbereitet ist

- ✅ `supabase/migrations/0001_init.sql`  komplettes Schema + RLS (öffentlich
  lesbar, nur eingeloggte Admins schreiben).
- ✅ `supabase/seed.sql`  Bereiche & Kollektionen.
- ✅ `src/lib/supabase/{server,client}.ts`  Supabase-Clients (geben `null`
  zurück, solange keine Keys gesetzt sind).
- ✅ `src/lib/data.ts`  Datenschicht mit automatischem Umschalten Mock↔Supabase.
- ✅ UI komplett auf die Datenschicht umgestellt.

## Als Nächstes (Phase 2)

- Admin-Login absichern (Middleware + Supabase Auth).
- Cloudflare **R2** (Fotos) + **Stream** (Video): Direkt-Upload aus dem
  Admin-Panel via signierte URLs; Referenzen landen in `media_items`.
