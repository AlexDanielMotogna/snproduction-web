"use client";

import type { MediaItem } from "@/lib/types";
import { MediaTile } from "./media-tile";

export function GalleryGrid({
  items,
  onOpen,
}: {
  items: MediaItem[];
  onOpen: (index: number) => void;
}) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {items.map((item, i) => (
        <MediaTile key={item.id} item={item} onClick={() => onOpen(i)} />
      ))}
    </div>
  );
}
