import "server-only";
import type { Category, MediaItem, Subcategory } from "./types";
import {
  categories as mockCategories,
  getCategory as mockGetCategory,
  getSubcategory as mockGetSubcategory,
} from "./mock-data";
import { createSupabaseServerClient, isSupabaseConfigured } from "./supabase/server";

/**
 * Single data-access layer for the whole app.
 *
 * Today it returns the mock data; once Supabase env vars are set it reads
 * from the database instead  the UI never changes, only this file decides
 * the source. All functions are async so server components can `await` them.
 */

// ── Row → domain mapping (Supabase) ────────────────────────────
type MediaRow = {
  id: string;
  type: MediaItem["type"];
  title: string | null;
  thumbnail_url: string | null;
  storage_key: string | null;
  stream_uid: string | null;
  width: number | null;
  height: number | null;
  taken_at: string | null;
  position: number | null;
};

function mapMedia(r: MediaRow): MediaItem {
  return {
    id: r.id,
    type: r.type,
    title: r.title ?? "",
    thumbnailUrl: r.thumbnail_url ?? "",
    // Photo → public R2 URL; video → Stream playback (refined in Phase 2/3).
    sourceUrl: r.thumbnail_url ?? "",
    width: r.width ?? 1200,
    height: r.height ?? 800,
    date: r.taken_at ?? "",
  };
}

type SubRow = {
  slug: string;
  name: string;
  description: string | null;
  cover_url: string | null;
  position: number | null;
  media_items: MediaRow[] | null;
};

function mapSub(r: SubRow): Subcategory {
  const media = (r.media_items ?? [])
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map(mapMedia);
  return {
    slug: r.slug,
    name: r.name,
    description: r.description ?? undefined,
    coverUrl: r.cover_url ?? "",
    media,
  };
}

type CatRow = {
  slug: string;
  name: string;
  description: string | null;
  cover_url: string | null;
  position: number | null;
  subcategories: SubRow[] | null;
};

function mapCat(r: CatRow): Category {
  const subcategories = (r.subcategories ?? [])
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
    .map(mapSub);
  return {
    slug: r.slug,
    name: r.name,
    description: r.description ?? undefined,
    coverUrl: r.cover_url ?? "",
    subcategories,
  };
}

const SELECT_FULL =
  "slug,name,description,cover_url,position," +
  "subcategories(slug,name,description,cover_url,position," +
  "media_items(id,type,title,thumbnail_url,storage_key,stream_uid,width,height,taken_at,position))";

// ── Public API ─────────────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("categories")
        .select(SELECT_FULL)
        .order("position");
      if (error) throw error;
      return (data as unknown as CatRow[]).map(mapCat);
    }
  }
  return mockCategories;
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("categories")
        .select(SELECT_FULL)
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data ? mapCat(data as unknown as CatRow) : undefined;
    }
  }
  return mockGetCategory(slug);
}

export async function getSubcategory(
  categorySlug: string,
  subSlug: string,
): Promise<{ category: Category; subcategory: Subcategory } | undefined> {
  const category = await getCategory(categorySlug);
  const subcategory = category?.subcategories.find((s) => s.slug === subSlug);
  if (!category || !subcategory) {
    return isSupabaseConfigured() ? undefined : mockGetSubcategory(categorySlug, subSlug);
  }
  return { category, subcategory };
}

/** Curated hero images  one per subcategory cover. */
export async function getHeroImages(): Promise<
  { src: string; title: string; href: string }[]
> {
  const cats = await getCategories();
  return cats.flatMap((c) =>
    c.subcategories
      .filter((s) => s.coverUrl)
      .map((s) => ({ src: s.coverUrl, title: s.name, href: `/${c.slug}/${s.slug}` })),
  );
}

/** Pure helper  total media in a category. */
export function countMedia(category: Category): number {
  return category.subcategories.reduce((n, s) => n + s.media.length, 0);
}
