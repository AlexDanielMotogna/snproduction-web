"use client";

import { useEffect, useMemo, useState } from "react";
import {
  GridIcon,
  ImageIcon,
  SliderIcon,
  VideoIcon,
} from "@/components/ui/icons";
import { SegmentedControl } from "@/components/ui/segmented-control";
import type { MediaItem } from "@/lib/types";
import { GalleryGrid } from "./gallery-grid";
import { Lightbox } from "./lightbox";
import { MediaSlider } from "./media-slider";

type View = "grid" | "slider";
type Filter = "all" | "photo" | "video";

const VIEW_KEY = "sn:gallery-view";

export function GalleryView({ items }: { items: MediaItem[] }) {
  const [view, setView] = useState<View>("grid");
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Remember the user's preferred layout across visits.
  useEffect(() => {
    const saved = localStorage.getItem(VIEW_KEY);
    if (saved === "grid" || saved === "slider") setView(saved);
  }, []);

  function changeView(next: View) {
    setView(next);
    localStorage.setItem(VIEW_KEY, next);
  }

  const counts = useMemo(
    () => ({
      all: items.length,
      photo: items.filter((m) => m.type === "photo").length,
      video: items.filter((m) => m.type === "video").length,
    }),
    [items],
  );

  const filtered = useMemo(
    () => items.filter((m) => filter === "all" || m.type === filter),
    [items, filter],
  );

  return (
    <div>
      {/* Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl<Filter>
          aria-label="Nach Typ filtern"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `Alle (${counts.all})` },
            {
              value: "photo",
              label: `Fotos (${counts.photo})`,
              icon: <ImageIcon className="h-3.5 w-3.5" />,
            },
            {
              value: "video",
              label: `Videos (${counts.video})`,
              icon: <VideoIcon className="h-3.5 w-3.5" />,
            },
          ]}
        />

        <SegmentedControl<View>
          aria-label="Ansicht wechseln"
          value={view}
          onChange={changeView}
          options={[
            {
              value: "grid",
              label: "Raster",
              icon: <GridIcon className="h-3.5 w-3.5" />,
            },
            {
              value: "slider",
              label: "Slider",
              icon: <SliderIcon className="h-3.5 w-3.5" />,
            },
          ]}
        />
      </div>

      {/* Content  keyed so it re-animates when view/filter changes. */}
      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-carbon-700 px-6 py-12 text-center text-ash-400">
          Keine {filter === "video" ? "Videos" : "Fotos"} in dieser Kollektion.
        </p>
      ) : (
        <div key={`${view}-${filter}`} className="animate-fade-up">
          {view === "grid" ? (
            <GalleryGrid items={filtered} onOpen={setOpenIndex} />
          ) : (
            <MediaSlider items={filtered} onOpen={setOpenIndex} />
          )}
        </div>
      )}

      <Lightbox
        items={filtered}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </div>
  );
}
