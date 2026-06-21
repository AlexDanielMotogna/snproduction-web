# SN Production  Plataforma de Vídeo y Fotografía

Web de portfolio + panel de administración para una empresa de producción
audiovisual. Diseño carbón oscuro. Ver [`PLAN.md`](./PLAN.md) para la
planificación completa, arquitectura y costes.

## Estado: Fase 0 (datos mock)

Esta fase monta el proyecto y el diseño con **datos de ejemplo** (sin backend
real todavía). Las imágenes son placeholders de `picsum.photos`.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- Datos mock en `src/lib/mock-data.ts` (se sustituirá por Supabase + Cloudflare R2/Stream)

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

```
src/
  app/
    page.tsx                         Home (hero + colecciones)
    [category]/page.tsx              Sección → lista de colecciones
    [category]/[subcategory]/page.tsx  Galería de fotos/vídeos
    admin/                           Panel de gestión (vista previa)
  components/                        UI (cards, grid, header, footer…)
  lib/
    types.ts                         Modelo de datos
    mock-data.ts                     Datos de ejemplo
```

## Próximas fases

- **Fase 1**  Modelo real + admin de Categorías/Subcategorías
- **Fase 2**  Subidas directas a Cloudflare R2 (fotos) y Stream (vídeo)
- **Fase 3**  Galería pública con lightbox y reproductor
- **Fase 4**  SEO, Open Graph, pulido y responsive
