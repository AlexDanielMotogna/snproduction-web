"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  PlayIcon,
} from "@/components/ui/icons";
import type { MediaItem } from "@/lib/types";

interface LightboxProps {
  items: MediaItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function Lightbox({ items, index, onClose, onIndexChange }: LightboxProps) {
  const open = index !== null && items[index] != null;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    // Lock background scroll while open.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go, onClose]);

  if (!open || index === null) return null;
  const item = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-carbon-950/95 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close */}
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-carbon-700 bg-carbon-900/80 text-ash-200 transition-colors hover:border-accent hover:text-accent"
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      {/* Prev / Next */}
      <NavButton side="left" onClick={(e) => { e.stopPropagation(); go(-1); }} />
      <NavButton side="right" onClick={(e) => { e.stopPropagation(); go(1); }} />

      {/* Content */}
      <figure
        className="relative mx-4 flex max-h-[85vh] w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
          <Image
            src={item.sourceUrl}
            alt={item.title}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
          {item.type === "video" && (
            <div className="absolute inset-0 flex items-center justify-center bg-carbon-950/30">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-carbon-950">
                <PlayIcon className="h-7 w-7" />
              </span>
            </div>
          )}
        </div>

        <figcaption className="mt-3 flex items-center gap-3 text-sm text-ash-300">
          {item.type === "video" && (
            <Badge variant="outline">
              <PlayIcon className="h-3.5 w-3.5" />
              Video
            </Badge>
          )}
          <span>{item.title}</span>
          <span className="text-ash-400">
            · {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

function NavButton({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Anterior" : "Siguiente"}
      onClick={onClick}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-carbon-700 bg-carbon-900/80 text-ash-200 transition-colors hover:border-accent hover:text-accent ${
        side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6"
      }`}
    >
      {side === "left" ? (
        <ChevronLeftIcon className="h-5 w-5" />
      ) : (
        <ChevronRightIcon className="h-5 w-5" />
      )}
    </button>
  );
}
