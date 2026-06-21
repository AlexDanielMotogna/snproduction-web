export type MediaType = "photo" | "video";

export interface MediaItem {
  id: string;
  type: MediaType;
  title: string;
  /** Display image. For videos this is the poster/thumbnail. */
  thumbnailUrl: string;
  /** Full-size asset (photo) or stream/playback URL (video). */
  sourceUrl: string;
  /** Aspect ratio hint for the masonry grid. */
  width: number;
  height: number;
  /** ISO date  used for ordering and display. */
  date: string;
}

export interface Subcategory {
  /** URL-safe identifier, e.g. "rhinos". */
  slug: string;
  name: string;
  description?: string;
  coverUrl: string;
  media: MediaItem[];
}

export interface Category {
  slug: string;
  name: string;
  description?: string;
  coverUrl: string;
  subcategories: Subcategory[];
}
