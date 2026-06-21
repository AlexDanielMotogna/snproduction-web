import type { Category, MediaItem, Subcategory } from "./types";

/**
 * MOCK DATA  Phase 0.
 *
 * Stands in for the database (Supabase) + storage (Cloudflare R2/Stream).
 * Images are picsum.photos placeholders; "videos" reuse them as posters.
 *
 * Structure mirrors SN Production's real services (categories = services):
 *   1. Events & Aftermovies
 *   2. Fotoshootings (Privat & Business)
 *   3. Content für Unternehmen
 */

function media(
  seed: string,
  title: string,
  type: MediaItem["type"],
  date: string,
  landscape = true,
): MediaItem {
  const [w, h] = landscape ? [1200, 800] : [800, 1100];
  const url = `https://picsum.photos/seed/${seed}/${w}/${h}`;
  return {
    id: seed,
    type,
    title,
    thumbnailUrl: url,
    sourceUrl: url,
    width: w,
    height: h,
    date,
  };
}

function sub(
  slug: string,
  name: string,
  description: string,
  coverSeed: string,
  items: MediaItem[],
): Subcategory {
  return {
    slug,
    name,
    description,
    coverUrl: `https://picsum.photos/seed/${coverSeed}/1200/800`,
    media: items,
  };
}

export const categories: Category[] = [
  {
    slug: "events",
    name: "Events & Aftermovies",
    description:
      "Event-Fotografie und Aftermovies – wir halten den Moment fest und machen ihn erlebbar.",
    coverUrl: "https://picsum.photos/seed/events-cover/1600/900",
    subcategories: [
      sub("rhinos", "Rhinos", "Sportevent – Spieltage und Backstage.", "rhinos-cover", [
        media("rhinos-1", "Anpfiff", "photo", "2026-05-03"),
        media("rhinos-2", "Highlights-Reel", "video", "2026-05-03"),
        media("rhinos-3", "Tackle", "photo", "2026-05-10", false),
        media("rhinos-4", "Kabine", "photo", "2026-05-10"),
        media("rhinos-5", "Jubel", "photo", "2026-05-17"),
        media("rhinos-6", "Aftermovie", "video", "2026-05-17"),
        media("rhinos-7", "Fans", "photo", "2026-05-24", false),
        media("rhinos-8", "Training", "photo", "2026-05-24"),
      ]),
      sub("summer-opening", "Summer Opening", "Party-Aftermovie und Galerie.", "summer-cover", [
        media("summer-1", "Aftermovie", "video", "2026-06-06"),
        media("summer-2", "DJ-Set", "photo", "2026-06-06"),
        media("summer-3", "Crowd", "photo", "2026-06-06", false),
        media("summer-4", "Lichter", "photo", "2026-06-06"),
        media("summer-5", "Reel (vertikal)", "video", "2026-06-06", false),
        media("summer-6", "Bar", "photo", "2026-06-06"),
      ]),
      sub("hochzeit-anna-tom", "Hochzeit Anna & Tom", "Trauung und Feier – cinematic.", "annatom-cover", [
        media("at-1", "Trauung", "photo", "2026-05-30"),
        media("at-2", "Trailer", "video", "2026-05-30"),
        media("at-3", "Porträt", "photo", "2026-05-30", false),
        media("at-4", "Erster Tanz", "photo", "2026-05-30"),
        media("at-5", "Details", "photo", "2026-05-30", false),
      ]),
    ],
  },
  {
    slug: "fotoshootings",
    name: "Fotoshootings",
    description: "Fotoshootings für Privat & Business – authentisch und professionell.",
    coverUrl: "https://picsum.photos/seed/shootings-cover/1600/900",
    subcategories: [
      sub("privat", "Privat", "Porträt, Familie und persönliche Shootings.", "privat-cover", [
        media("priv-1", "Porträt", "photo", "2026-04-12", false),
        media("priv-2", "Familie", "photo", "2026-04-12"),
        media("priv-3", "Outdoor", "photo", "2026-04-19"),
        media("priv-4", "Studio", "photo", "2026-04-19", false),
        media("priv-5", "Paar", "photo", "2026-04-26"),
      ]),
      sub("business", "Business", "Team-Fotos, Headshots und Imagebilder.", "business-cover", [
        media("biz-1", "Headshot", "photo", "2026-03-15", false),
        media("biz-2", "Team", "photo", "2026-03-15"),
        media("biz-3", "Büro", "photo", "2026-03-15"),
        media("biz-4", "Imagefilm", "video", "2026-03-15"),
        media("biz-5", "Portrait Business", "photo", "2026-03-22", false),
      ]),
    ],
  },
  {
    slug: "content",
    name: "Content für Unternehmen",
    description:
      "Social-Media-Content für Unternehmen – Reels, Produkt- und Markeninhalte.",
    coverUrl: "https://picsum.photos/seed/content-cover/1600/900",
    subcategories: [
      sub("social-reels", "Social Media Reels", "Vertikale Reels für Instagram & TikTok.", "reels-cover", [
        media("reel-1", "Reel – Gastro", "video", "2026-05-02", false),
        media("reel-2", "Reel – Fashion", "video", "2026-05-09", false),
        media("reel-3", "Behind the Scenes", "photo", "2026-05-09"),
        media("reel-4", "Reel – Fitness", "video", "2026-05-16", false),
      ]),
      sub("marke-produkt", "Marke & Produkt", "Produkt- und Markeninhalte für Kampagnen.", "brand-cover", [
        media("brand-1", "Produkt-Setup", "photo", "2026-04-04"),
        media("brand-2", "Produktfilm", "video", "2026-04-04"),
        media("brand-3", "Flat Lay", "photo", "2026-04-11", false),
        media("brand-4", "Kampagne", "photo", "2026-04-11"),
      ]),
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getSubcategory(
  categorySlug: string,
  subSlug: string,
): { category: Category; subcategory: Subcategory } | undefined {
  const category = getCategory(categorySlug);
  const subcategory = category?.subcategories.find((s) => s.slug === subSlug);
  if (!category || !subcategory) return undefined;
  return { category, subcategory };
}

export function countMedia(category: Category): number {
  return category.subcategories.reduce((n, s) => n + s.media.length, 0);
}

/** A curated set of images for the hero carousel (one per subcategory cover). */
export function getHeroImages(): { src: string; title: string; href: string }[] {
  return categories.flatMap((c) =>
    c.subcategories.map((s) => ({
      src: s.coverUrl,
      title: s.name,
      href: `/${c.slug}/${s.slug}`,
    })),
  );
}
