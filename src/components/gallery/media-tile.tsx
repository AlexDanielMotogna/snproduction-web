"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { PlayIcon } from "@/components/ui/icons";
import type { MediaItem } from "@/lib/types";

interface MediaTileProps {
  item: MediaItem;
  /** "masonry" keeps natural height; "fixed" uses a 4:3 frame (slider). */
  layout?: "masonry" | "fixed";
  onClick?: () => void;
}

export function MediaTile({ item, layout = "masonry", onClick }: MediaTileProps) {
  const fixed = layout === "fixed";

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative block w-full overflow-hidden rounded-lg border border-carbon-800 bg-carbon-850 text-left",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
        layout === "masonry" && "mb-4 break-inside-avoid",
      )}
    >
      {fixed ? (
        <div className="relative aspect-[4/3]">
          <Image
            src={item.thumbnailUrl}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 32vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <Image
          src={item.thumbnailUrl}
          alt={item.title}
          width={item.width}
          height={item.height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-950/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      {item.type === "video" && (
        <Badge variant="solid" className="absolute left-3 top-3">
          <PlayIcon className="h-3.5 w-3.5" />
          Video
        </Badge>
      )}

      <span className="absolute inset-x-0 bottom-0 translate-y-1 p-3 text-sm font-medium text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
        {item.title}
      </span>
    </button>
  );
}
